const calculateDiscount = (
  subtotal,
  uniqueCategories
) => {
  let discount = 0;

  if (subtotal >= 5000) {
    discount += subtotal * 0.15;
  } else if (subtotal >= 3000) {
    discount += subtotal * 0.1;
  } else if (subtotal >= 1000) {
    discount += subtotal * 0.05;
  }

  // Diversity bonus
  if (uniqueCategories >= 3) {
    discount += subtotal * 0.05;
  }

  return discount;
};

module.exports = {
  calculateDiscount,
};