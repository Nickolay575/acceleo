// Mock data for calculator - will be replaced with backend integration later

export const mockCalculatorData = {
  defaultValues: {
    priceInCny: 100,
    exchangeRate: 130,
    weight: 2,
    deliveryPricePerKg: 800,
    markup: 20
  },
  
  // Sample calculations for testing
  sampleCalculations: [
    {
      input: {
        priceInCny: 100,
        exchangeRate: 130,
        weight: 2,
        deliveryPricePerKg: 800,
        markup: 20
      },
      expected: {
        productCostInTenge: 13000,
        deliveryCost: 1600,
        subtotal: 14600,
        markupAmount: 2920,
        totalCost: 17520
      }
    },
    {
      input: {
        priceInCny: 250,
        exchangeRate: 135,
        weight: 1.5,
        deliveryPricePerKg: 750,
        markup: 15
      },
      expected: {
        productCostInTenge: 33750,
        deliveryCost: 1125,
        subtotal: 34875,
        markupAmount: 5231.25,
        totalCost: 40106.25
      }
    }
  ],

  // Settings that could be saved/loaded from backend
  userPreferences: {
    defaultExchangeRate: 130,
    defaultDeliveryRate: 800,
    defaultMarkup: 20,
    lastUsedValues: null
  }
};

// Mock API functions (to be replaced with real API calls)
export const mockAPI = {
  saveCalculation: async (calculationData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Saving calculation:', calculationData);
    return { success: true, id: Date.now() };
  },
  
  getExchangeRate: async () => {
    // Simulate fetching current exchange rate
    await new Promise(resolve => setTimeout(resolve, 300));
    return { rate: 130.45, timestamp: new Date() };
  },
  
  getUserPreferences: async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockCalculatorData.userPreferences;
  },
  
  saveUserPreferences: async (preferences) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log('Saving preferences:', preferences);
    return { success: true };
  }
};