"use client";

import React, { useState } from "react";
import ErrorPage from "./error";

const App = () => {
  const [error, setError] = useState<Error | null>(null);

  return (
    <div>
      <h1>Pagina di esempio</h1>

      <button onClick={() => setError(new Error("Errore di esempio"))}>
        Genera errore
      </button>

      {error && (
        <ErrorPage
          error={error}
          reset={() => {
            console.log("adesso resetto cose... ");
          }}
        />
      )}
    </div>
  );
};

export default App;
