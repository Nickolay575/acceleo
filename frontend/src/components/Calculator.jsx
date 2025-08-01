import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Calculator as CalculatorIcon, Copy } from 'lucide-react';
import { toast } from './ui/toast';

const Calculator = () => {
  const [inputs, setInputs] = useState({
    priceInCny: '',
    exchangeRate: '',
    weight: '',
    deliveryPricePerKg: '',
    markup: ''
  });

  const [results, setResults] = useState({
    productCostInTenge: 0,
    deliveryCost: 0,
    subtotal: 0,
    markupAmount: 0,
    totalCost: 0
  });

  const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-KZ', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(num);
  };

  const calculateCosts = () => {
    const priceInCny = parseFloat(inputs.priceInCny) || 0;
    const exchangeRate = parseFloat(inputs.exchangeRate) || 0;
    const weight = parseFloat(inputs.weight) || 0;
    const deliveryPricePerKg = parseFloat(inputs.deliveryPricePerKg) || 0;
    const markup = parseFloat(inputs.markup) || 0;

    const productCostInTenge = priceInCny * exchangeRate;
    const deliveryCost = weight * deliveryPricePerKg;
    const subtotal = productCostInTenge + deliveryCost;
    const markupAmount = subtotal * (markup / 100);
    const totalCost = subtotal + markupAmount;

    setResults({
      productCostInTenge,
      deliveryCost,
      subtotal,
      markupAmount,
      totalCost
    });
  };

  useEffect(() => {
    calculateCosts();
  }, [inputs]);

  const handleInputChange = (field, value) => {
    // Allow only numbers and decimal points
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setInputs(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const copyToClipboard = () => {
    const textToCopy = `Итоговая стоимость: ${formatNumber(results.totalCost)} ₸`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      toast({
        title: "Скопировано!",
        description: "Итоговая стоимость скопирована в буфер обмена",
      });
    });
  };

  const setDefaultValues = () => {
    setInputs({
      priceInCny: '100',
      exchangeRate: '70',
      weight: '2',
      deliveryPricePerKg: '2050',
      markup: '20'
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CalculatorIcon className="h-8 w-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">
              Калькулятор стоимости товара
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Рассчитайте итоговую стоимость товара из Китая с доставкой в Казахстан
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Параметры расчета</h2>
              <Button 
                onClick={setDefaultValues}
                variant="outline" 
                size="sm"
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                Пример
              </Button>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="priceInCny" className="text-gray-300 mb-2 block">
                  Цена товара в юанях (CNY)
                </Label>
                <Input
                  id="priceInCny"
                  type="text"
                  placeholder="100"
                  value={inputs.priceInCny}
                  onChange={(e) => handleInputChange('priceInCny', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400"
                />
              </div>

              <div>
                <Label htmlFor="exchangeRate" className="text-gray-300 mb-2 block">
                  Курс CNY/KZT
                </Label>
                <Input
                  id="exchangeRate"
                  type="text"
                  placeholder="70"
                  value={inputs.exchangeRate}
                  onChange={(e) => handleInputChange('exchangeRate', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400"
                />
              </div>

              <div>
                <Label htmlFor="weight" className="text-gray-300 mb-2 block">
                  Вес товара (кг)
                </Label>
                <Input
                  id="weight"
                  type="text"
                  placeholder="2"
                  value={inputs.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400"
                />
              </div>

              <div>
                <Label htmlFor="deliveryPricePerKg" className="text-gray-300 mb-2 block">
                  Цена доставки за 1 кг (₸)
                </Label>
                <Input
                  id="deliveryPricePerKg"
                  type="text"
                  placeholder="2050"
                  value={inputs.deliveryPricePerKg}
                  onChange={(e) => handleInputChange('deliveryPricePerKg', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400"
                />
              </div>

              <div>
                <Label htmlFor="markup" className="text-gray-300 mb-2 block">
                  Накрутка (%)
                </Label>
                <Input
                  id="markup"
                  type="text"
                  placeholder="20"
                  value={inputs.markup}
                  onChange={(e) => handleInputChange('markup', e.target.value)}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400"
                />
              </div>
            </div>
          </Card>

          {/* Results Section */}
          <Card className="bg-gray-800 border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Результат расчета</h2>
              <Button 
                onClick={copyToClipboard}
                variant="outline" 
                size="sm"
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <Copy className="h-4 w-4 mr-2" />
                Копировать
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-700">
                <span className="text-gray-400">Стоимость товара:</span>
                <span className="text-white font-medium">
                  {formatNumber(results.productCostInTenge)} ₸
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-gray-700">
                <span className="text-gray-400">Стоимость доставки:</span>
                <span className="text-white font-medium">
                  {formatNumber(results.deliveryCost)} ₸
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-gray-700">
                <span className="text-gray-400">Подытог:</span>
                <span className="text-white font-medium">
                  {formatNumber(results.subtotal)} ₸
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-gray-700">
                <span className="text-gray-400">Накрутка ({inputs.markup}%):</span>
                <span className="text-white font-medium">
                  {formatNumber(results.markupAmount)} ₸
                </span>
              </div>

              <div className="flex justify-between items-center py-4 bg-gradient-to-r from-gray-700 to-gray-600 rounded-lg px-4 mt-6">
                <span className="text-lg font-semibold text-white">Итоговая стоимость:</span>
                <span className="text-2xl font-bold text-blue-400">
                  {formatNumber(results.totalCost)} ₸
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Formula explanation */}
        <Card className="bg-gray-800 border-gray-700 p-6 mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Формула расчета</h3>
          <div className="text-gray-400 space-y-2">
            <p>• Стоимость товара = Цена в юанях × Курс CNY/KZT</p>
            <p>• Стоимость доставки = Вес × Цена доставки за кг</p>
            <p>• Подытог = Стоимость товара + Стоимость доставки</p>
            <p>• Накрутка = Подытог × (Накрутка % ÷ 100)</p>
            <p>• <span className="text-blue-400 font-medium">Итоговая стоимость = Подытог + Накрутка</span></p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Calculator;