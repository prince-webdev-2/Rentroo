import { createContext, useContext, useState } from 'react';


export const AppContext= createContext();

export const AppContextProvider= ({children})=> {
        const [isLogin, setIsLogin]= useState(false);



        // export using values
        const value= {isLogin, setIsLogin}


        return <AppContext.Provider value={value}>
                {children}
        </AppContext.Provider>
}

export const useAppContext = () => {
  return useContext(AppContext);
};