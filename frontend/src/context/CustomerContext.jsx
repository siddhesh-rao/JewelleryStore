import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CUSTOMER_KEY = "raojewellers_customer";
const FAVOURITES_KEY = "raojewellers_favourites";

const CustomerContext = createContext(null);

export const CustomerProvider = ({ children }) => {
  const [customer, setCustomer] = useState(null);
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const savedCustomer = localStorage.getItem(CUSTOMER_KEY);
    const savedFavourites = localStorage.getItem(FAVOURITES_KEY);

    if (savedCustomer) {
      setCustomer(JSON.parse(savedCustomer));
    }

    if (savedFavourites) {
      setFavourites(JSON.parse(savedFavourites));
    }
  }, []);

  const saveCustomer = (profile) => {
    const normalizedProfile = {
      name: profile.name?.trim(),
      contact: profile.contact?.trim(),
      email: profile.email?.trim() || "",
    };

    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(normalizedProfile));
    setCustomer(normalizedProfile);
    return normalizedProfile;
  };

  const logoutCustomer = () => {
    localStorage.removeItem(CUSTOMER_KEY);
    setCustomer(null);
  };

  const toggleFavourite = (productId) => {
    setFavourites((current) => {
      const next = current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId];

      localStorage.setItem(FAVOURITES_KEY, JSON.stringify(next));
      return next;
    });
  };

  const clearFavourites = () => {
    localStorage.removeItem(FAVOURITES_KEY);
    setFavourites([]);
  };

  const value = useMemo(
    () => ({
      customer,
      isCustomerLoggedIn: Boolean(customer?.contact),
      favourites,
      loginCustomer: saveCustomer,
      rememberCustomer: saveCustomer,
      logoutCustomer,
      toggleFavourite,
      clearFavourites,
      isFavourite: (productId) => favourites.includes(productId),
    }),
    [customer, favourites]
  );

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>;
};

export const useCustomer = () => {
  const context = useContext(CustomerContext);

  if (!context) {
    throw new Error("useCustomer must be used within CustomerProvider");
  }

  return context;
};
