import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Boutique from "./pages/boutique";
import Produit from "./pages/produit";
import Panier from "./pages/panier";
import Commande from "./pages/commande";
import Suivi from "./pages/suivi";
import Atelier from "./pages/atelier";
import Cgv from "./pages/cgv";
import Livraison from "./pages/livraison";
import Wordpress from "./pages/wordpress";
import { Provider } from "./components/provider";
import { Layout } from "./components/layout";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-6 py-32 text-center">
      <p className="label">Erreur 404</p>
      <h1 className="mt-5 text-[2.2rem]">Cette page s'est envolée.</h1>
      <a
        href="/boutique"
        className="mt-9 inline-flex h-12 items-center rounded-full bg-encre px-7 text-[0.9rem] text-creme transition-colors hover:bg-dore"
      >
        Retour à la boutique
      </a>
    </div>
  );
}

function App() {
  return (
    <Provider>
      <Layout>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/boutique" component={Boutique} />
          <Route path="/boutique/:slug" component={Produit} />
          <Route path="/panier" component={Panier} />
          <Route path="/commande/:reference" component={Commande} />
          <Route path="/suivi" component={Suivi} />
          <Route path="/atelier" component={Atelier} />
          <Route path="/livraison" component={Livraison} />
          <Route path="/cgv" component={Cgv} />
          <Route path="/wordpress" component={Wordpress} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
