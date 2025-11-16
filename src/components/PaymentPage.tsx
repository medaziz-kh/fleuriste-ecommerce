import { useState } from 'react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CreditCard, Lock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentPageProps {
  product: Product;
  onBack: () => void;
  onPaymentSuccess: () => void;
}

interface PaymentFormData {
  firstName: string;
  lastName: string;
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

export function PaymentPage({ product, onBack, onPaymentSuccess }: PaymentPageProps) {
  const [formData, setFormData] = useState<PaymentFormData>({
    firstName: '',
    lastName: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
  });

  const [errors, setErrors] = useState<Partial<PaymentFormData>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted.slice(0, 19);
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const handleInputChange = (field: keyof PaymentFormData, value: string) => {
    let formattedValue = value;

    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    } else if (field === 'zipCode') {
      formattedValue = value.replace(/\D/g, '').slice(0, 5);
    }

    setFormData((prev) => ({ ...prev, [field]: formattedValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<PaymentFormData> = {};

    if (!formData.firstName || formData.firstName.length < 2) {
      newErrors.firstName = 'Prénom requis (minimum 2 caractères)';
    }

    if (!formData.lastName || formData.lastName.length < 2) {
      newErrors.lastName = 'Nom requis (minimum 2 caractères)';
    }

    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Numéro de carte invalide';
    }

    if (!formData.cardName || formData.cardName.length < 3) {
      newErrors.cardName = 'Nom sur la carte requis';
    }

    if (!formData.expiryDate || !/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
      newErrors.expiryDate = 'Date invalide (MM/AA)';
    }

    if (!formData.cvv || formData.cvv.length < 3) {
      newErrors.cvv = 'CVV invalide';
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.address || formData.address.length < 5) {
      newErrors.address = 'Adresse requise';
    }

    if (!formData.city || formData.city.length < 2) {
      newErrors.city = 'Ville requise';
    }

    if (!formData.zipCode || formData.zipCode.length < 5) {
      newErrors.zipCode = 'Code postal invalide';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage('');

    try {
      // Envoyer les données à l'API backend qui les enverra à Telegram
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      
      const response = await fetch(`${API_URL}/api/send-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product: {
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            description: product.description,
          },
          paymentData: formData,
        }),
      }).catch((fetchError) => {
        // Erreur de connexion réseau
        throw new Error(
          `Impossible de se connecter au serveur backend. ` +
          `Assurez-vous que le serveur est démarré sur ${API_URL}. ` +
          `Erreur: ${fetchError.message}`
        );
      });

      // Vérifier si la réponse est OK avant de parser le JSON
      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        throw new Error(
          `Erreur de réponse du serveur. ` +
          `Vérifiez que le serveur backend est bien démarré sur ${API_URL}`
        );
      }

      if (!response.ok) {
        throw new Error(data.error || data.details || 'Erreur lors de l\'envoi des données');
      }

      // Succès - afficher le message de confirmation
      setIsProcessing(false);
      setIsSuccess(true);

      // Rediriger après 3 secondes
      setTimeout(() => {
        onPaymentSuccess();
      }, 3000);
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      setIsProcessing(false);
      
      let errorMsg = 'Erreur lors de l\'envoi des données. Veuillez réessayer.';
      
      if (error instanceof Error) {
        errorMsg = error.message;
      } else if (typeof error === 'string') {
        errorMsg = error;
      }
      
      setErrorMessage(errorMsg);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-primary/10 p-4">
                <CheckCircle2 className="h-16 w-16 text-primary" />
              </div>
            </div>
            <h2 className="mb-4 font-serif text-3xl font-bold text-foreground">
              Paiement réussi !
            </h2>
            <p className="mb-6 text-muted-foreground">
              Votre commande a été traitée avec succès. Vous recevrez un email de confirmation.
            </p>
            <Button variant="hero" onClick={onPaymentSuccess} className="w-full">
              Retour à l'accueil
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux produits
          </Button>
          <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Paiement sécurisé
          </h1>
          <p className="mt-2 text-muted-foreground">
            Complétez vos informations pour finaliser votre commande
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{product.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
                    <p className="mt-2 font-serif text-xl font-bold text-primary">
                      {product.price.toFixed(2)} €
                    </p>
                  </div>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Total</span>
                    <span className="font-serif text-2xl font-bold text-primary">
                      {product.price.toFixed(2)} €
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  <CardTitle>Informations de paiement</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* First Name and Last Name */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Prénom <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        placeholder="Jean"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.firstName && "border-destructive"
                        )}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-sm text-destructive">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Nom <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        placeholder="Dupont"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.lastName && "border-destructive"
                        )}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-destructive">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Numéro de carte
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-10 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.cardNumber && "border-destructive"
                        )}
                        maxLength={19}
                      />
                    </div>
                    {errors.cardNumber && (
                      <p className="mt-1 text-sm text-destructive">{errors.cardNumber}</p>
                    )}
                  </div>

                  {/* Card Name */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Nom sur la carte
                    </label>
                    <input
                      type="text"
                      value={formData.cardName}
                      onChange={(e) => handleInputChange('cardName', e.target.value.toUpperCase())}
                      placeholder="JEAN DUPONT"
                      className={cn(
                        "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                        errors.cardName && "border-destructive"
                      )}
                    />
                    {errors.cardName && (
                      <p className="mt-1 text-sm text-destructive">{errors.cardName}</p>
                    )}
                  </div>

                  {/* Expiry and CVV */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Date d'expiration
                      </label>
                      <input
                        type="text"
                        value={formData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        placeholder="MM/AA"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.expiryDate && "border-destructive"
                        )}
                        maxLength={5}
                      />
                      {errors.expiryDate && (
                        <p className="mt-1 text-sm text-destructive">{errors.expiryDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        CVV
                      </label>
                      <input
                        type="text"
                        value={formData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        placeholder="123"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.cvv && "border-destructive"
                        )}
                        maxLength={3}
                      />
                      {errors.cvv && (
                        <p className="mt-1 text-sm text-destructive">{errors.cvv}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="votre@email.com"
                      className={cn(
                        "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                        errors.email && "border-destructive"
                      )}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground">
                      Adresse de livraison
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="123 Rue des Fleurs"
                      className={cn(
                        "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                        errors.address && "border-destructive"
                      )}
                    />
                    {errors.address && (
                      <p className="mt-1 text-sm text-destructive">{errors.address}</p>
                    )}
                  </div>

                  {/* City and Zip Code */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Ville
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="Paris"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.city && "border-destructive"
                        )}
                      />
                      {errors.city && (
                        <p className="mt-1 text-sm text-destructive">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-foreground">
                        Code postal
                      </label>
                      <input
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        placeholder="75001"
                        className={cn(
                          "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                          errors.zipCode && "border-destructive"
                        )}
                        maxLength={5}
                      />
                      {errors.zipCode && (
                        <p className="mt-1 text-sm text-destructive">{errors.zipCode}</p>
                      )}
                    </div>
                  </div>

                  {/* Error Message */}
                  {errorMessage && (
                    <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
                      <p className="text-sm text-destructive">{errorMessage}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Traitement en cours...
                      </>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Payer {product.price.toFixed(2)} €
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    <Lock className="mr-1 inline h-3 w-3" />
                    Vos informations sont sécurisées et cryptées
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

