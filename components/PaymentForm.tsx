'use client'

import { useState } from 'react'
import { CreditCard, Lock } from 'lucide-react'

interface PaymentFormProps {
  amount: number
  bookingId: number
  onPaymentSuccess: () => void
  onPaymentError: (error: string) => void
}

export default function PaymentForm({ amount, bookingId, onPaymentSuccess, onPaymentError }: PaymentFormProps) {
  const [processing, setProcessing] = useState(false)
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProcessing(true)

    try {
      // In production, use Stripe Elements or similar secure payment form
      // For demo purposes, we'll simulate payment processing
      
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookingId,
          amount,
          paymentMethodId: 'pm_card_visa' // Mock payment method
        })
      })

      const data = await response.json()

      if (data.success) {
        onPaymentSuccess()
      } else {
        onPaymentError(data.error || 'Payment failed')
      }
    } catch (error) {
      onPaymentError('Payment processing error')
    } finally {
      setProcessing(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setCardDetails(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        <CreditCard className="w-6 h-6 mr-2 text-primary-600" />
        <h3 className="text-xl font-semibold">Payment Information</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cardholder Name
          </label>
          <input
            type="text"
            name="name"
            value={cardDetails.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Card Number
          </label>
          <input
            type="text"
            name="number"
            value={cardDetails.number}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expiry Date
            </label>
            <input
              type="text"
              name="expiry"
              value={cardDetails.expiry}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="MM/YY"
              maxLength={5}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CVV
            </label>
            <input
              type="text"
              name="cvv"
              value={cardDetails.cvv}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="123"
              maxLength={4}
              required
            />
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Service Amount:</span>
            <span>${amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Service Fee:</span>
            <span>${(amount * 0.1).toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center font-semibold text-lg">
            <span>Total:</span>
            <span>${(amount * 1.1).toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={processing}
          className="w-full btn-primary flex items-center justify-center"
        >
          {processing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 mr-2" />
              Pay ${(amount * 1.1).toFixed(2)}
            </>
          )}
        </button>

        <div className="text-center text-sm text-gray-500">
          <Lock className="w-4 h-4 inline mr-1" />
          Your payment information is secure and encrypted
        </div>
      </form>
    </div>
  )
}