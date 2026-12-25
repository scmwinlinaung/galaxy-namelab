import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { stripePromise } from '@api/utils/stripeClient';
import { finalizeOrder, loadPendingOrder } from '@api/utils/orderFinalization';
import { ROUTES } from '@constants/navigation';
import { getPrivateParam } from '../../utils/privateParams';
import { useT } from '../../i18n/I18nProvider';
import { fmt } from '../../i18n/format';

/**
 * Return URL landing page for Stripe payment methods that redirect the
 * browser away from the app to complete (e.g. Amazon Pay). Card, Apple Pay,
 * Google Pay and Link normally resolve without leaving the checkout modal,
 * but this page is required so any method Stripe decides to redirect still
 * completes the order correctly.
 *
 * Expected URL format: /payment-complete?payment_intent_client_secret=xxx
 */
type PageStatus = 'checking' | 'success' | 'processing' | 'failed' | 'unclear';

const PaymentCompletePage: React.FC = () => {
  const navigate = useNavigate();
  const t = useT().account.paymentComplete;
  // The effect runs once; read the latest translations through a ref.
  const tRef = useRef(t);
  tRef.current = t;
  const [status, setStatus] = useState<PageStatus>('checking');
  const [message, setMessage] = useState('');
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (hasRunRef.current) return;
    hasRunRef.current = true;

    const run = async () => {
      const t = tRef.current;
      const stripe = await stripePromise;
      const clientSecret = getPrivateParam('payment_intent_client_secret');

      if (!stripe || !clientSecret) {
        setStatus('failed');
        setMessage(t.cannotVerify);
        return;
      }

      const { paymentIntent } = await stripe.retrievePaymentIntent(clientSecret);

      if (paymentIntent?.status === 'processing') {
        setStatus('processing');
        setMessage(t.processing);
        return;
      }

      if (paymentIntent?.status !== 'succeeded') {
        setStatus('failed');
        setMessage(t.notCompleted);
        return;
      }

      const pending = loadPendingOrder();
      if (!pending) {
        // No pending order on file for this browser — most likely this page was already
        // completed once before (e.g. the user refreshed or came back later) and the
        // order was already created then, since a successful finalizeOrder() clears it.
        // We can't tell the difference from here without a "does this order exist"
        // endpoint, so don't alarm the user with a hard failure message.
        setStatus('unclear');
        setMessage(
          fmt(t.unclear, { ref: paymentIntent.id })
        );
        return;
      }

      const result = await finalizeOrder(paymentIntent.id, pending);

      if (result.success) {
        setStatus('success');
        setMessage(
          pending.isAutoCreated
            ? fmt(t.successAccount, { email: pending.email })
            : t.success
        );
        setTimeout(() => navigate(ROUTES.ORDERS, { replace: true }), 4000);
      } else if (result.unauthorized) {
        setStatus('failed');
        setMessage(t.sessionExpired);
      } else {
        setStatus('failed');
        setMessage(result.error || t.registerFailed);
      }
    };

    run();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-950 px-4">
      <div className="max-w-md text-center">
        {status === 'checking' && (
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mx-auto mb-6"></div>
        )}
        {status === 'success' && <FiCheckCircle className="text-green-400 text-6xl mx-auto mb-6" />}
        {(status === 'failed' || status === 'processing' || status === 'unclear') && (
          <FiAlertCircle className="text-amber-400 text-6xl mx-auto mb-6" />
        )}
        <h1 className="text-white text-lg font-body font-normal" aria-live="polite">{message || t.confirming}</h1>

        {(status === 'failed' || status === 'unclear') && (
          <button
            type="button"
            onClick={() => navigate(ROUTES.ORDERS)}
            className="mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-semibold transition-all cursor-pointer"
          >
            {t.checkMyOrders}
          </button>
        )}
      </div>
    </div>
  );
};

export default PaymentCompletePage;
