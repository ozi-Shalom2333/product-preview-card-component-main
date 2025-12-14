const Button = () => {
  return (
    <button className="bg-primary-dark hover:bg-primary-light transition duration-300 text-white text-sm font-medium py-3 rounded flex items-center justify-center gap-3 w-full">
      <img src="/images/icon-cart.svg" alt="" className="w-4 h-4" />
      <span>Add to Cart</span>
    </button>
  );
};

export default Button;
