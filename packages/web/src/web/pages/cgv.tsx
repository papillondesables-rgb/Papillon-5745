import { Link } from "wouter";
import { Section } from "../components/bits";

/** Champ a completer par le vendeur avant mise en ligne. */
function A({ children }: { children: React.ReactNode }) {
  return <span className="bg-dore/15 px-1 text-encre">[{children}]</span>;
}

const UPDATED = "5 octobre 2026";
const EMAIL = "bonjour@papillonsdessables.fr";

type Article = { title: string; body: React.ReactNode };

const ARTICLES: Article[] = [
  {
    title: "Objet et champ d'application",
    body: (
      <>
        <p>
          Les présentes conditions générales de vente (CGV) régissent les ventes de t-shirts
          conclues sur le site Papillons des Sables entre le vendeur désigné à l'article 2 et
          toute personne physique agissant à des fins non professionnelles (le « Client »).
        </p>
        <p>
          Toute commande implique l'acceptation sans réserve des CGV en vigueur au jour de la
          commande. Le Client reconnaît en avoir pris connaissance avant de valider son paiement.
          Le vendeur peut modifier les CGV à tout moment ; la version applicable est celle en
          ligne à la date de la commande.
        </p>
      </>
    ),
  },
  {
    title: "Identification du vendeur",
    body: (
      <ul className="space-y-1">
        <li>
          Dénomination : <A>nom ou raison sociale</A>, exploitant la marque Papillons des Sables
        </li>
        <li>
          Forme juridique : <A>ex. entrepreneur individuel / SAS</A>
        </li>
        <li>
          Siège : <A>adresse postale complète</A>
        </li>
        <li>
          SIRET : <A>numéro SIRET</A>
        </li>
        <li>
          TVA intracommunautaire : <A>numéro, ou « TVA non applicable, art. 293 B du CGI »</A>
        </li>
        <li>Contact : {EMAIL}</li>
      </ul>
    ),
  },
  {
    title: "Produits",
    body: (
      <>
        <p>
          Les produits sont des t-shirts unisexes en coton, disponibles en blanc et en noir, du S
          au XXL, imprimés à la demande. Chaque article est fabriqué après la commande par nos
          ateliers de production partenaires.
        </p>
        <p>
          Les visuels du site sont des représentations fidèles mais non contractuelles : de
          légères variations de teinte entre l'écran et le textile imprimé, ainsi qu'une
          tolérance de placement du motif de quelques millimètres, sont inhérentes à l'impression
          textile et ne constituent pas un défaut. Les mesures figurent dans le{" "}
          <Link to="/livraison" className="underline underline-offset-2">
            guide des tailles
          </Link>{" "}
          (tolérance 2 cm).
        </p>
      </>
    ),
  },
  {
    title: "Prix",
    body: (
      <>
        <p>
          Les prix sont indiqués en euros, toutes taxes comprises, hors frais de livraison. Les
          frais de livraison s'élèvent à 4,90 € par commande et sont offerts à partir de 75 €
          d'achat. Leur montant est affiché dans le panier avant tout paiement.
        </p>
        <p>
          Pour les livraisons hors Union européenne (Suisse, Royaume-Uni, Canada, États-Unis),
          d'éventuels droits de douane et taxes d'importation peuvent être réclamés au
          destinataire par les autorités locales ; ils restent à sa charge.
        </p>
        <p>
          Le prix applicable est celui affiché au moment de la validation de la commande.
        </p>
      </>
    ),
  },
  {
    title: "Commande",
    body: (
      <>
        <p>
          Le Client sélectionne le modèle, la couleur, la taille et la quantité, vérifie le
          contenu de son panier, saisit son adresse e-mail puis procède au paiement. Avant de
          payer, il peut corriger toute erreur de saisie.
        </p>
        <p>
          Le contrat de vente est formé à la confirmation du paiement. Un récapitulatif de
          commande, comprenant une référence de suivi, est alors affiché et envoyé par e-mail.
          Le vendeur se réserve le droit de refuser une commande en cas de litige antérieur ou
          de suspicion de fraude.
        </p>
      </>
    ),
  },
  {
    title: "Paiement",
    body: (
      <p>
        Le paiement s'effectue par carte bancaire via la plateforme sécurisée Stripe. Le montant
        est débité au moment de la commande. Le vendeur n'a jamais accès aux données bancaires du
        Client, qui sont traitées exclusivement par Stripe.
      </p>
    ),
  },
  {
    title: "Fabrication et livraison",
    body: (
      <>
        <p>
          Les articles sont livrés en France, Belgique, Suisse, Luxembourg, Allemagne, Espagne,
          Italie, Pays-Bas, Portugal, Royaume-Uni, Canada et États-Unis, à l'adresse indiquée
          lors du paiement.
        </p>
        <p>
          Délais indicatifs : impression sous 2 à 4 jours ouvrés, puis 3 à 5 jours ouvrés de
          transport en France métropolitaine et 7 à 12 jours pour les autres destinations. En
          tout état de cause, la livraison intervient au plus tard 30 jours après la commande.
          Un numéro de suivi est communiqué dès l'expédition.
        </p>
        <p>
          En cas de retard au-delà de ce délai, le Client peut, après avoir enjoint le vendeur
          d'effectuer la livraison dans un délai supplémentaire raisonnable, résoudre le contrat
          par écrit et obtenir le remboursement intégral des sommes versées (articles L216-6 et
          suivants du Code de la consommation).
        </p>
        <p>
          Les risques de perte ou d'endommagement sont transférés au Client lorsqu'il prend
          physiquement possession des articles. Toute anomalie constatée à la réception (colis
          endommagé, article manquant) doit être signalée à {EMAIL} avec photos dans les meilleurs
          délais.
        </p>
      </>
    ),
  },
  {
    title: "Droit de rétractation",
    body: (
      <>
        <p>
          Conformément à l'article L221-18 du Code de la consommation, le Client dispose de 14
          jours à compter de la réception de sa commande pour se rétracter, sans avoir à motiver
          sa décision. Il notifie sa décision par e-mail à {EMAIL}, au moyen du formulaire
          ci-dessous ou de toute déclaration dénuée d'ambiguïté.
        </p>
        <p>
          Le Client renvoie les articles, non portés, non lavés et dans leur état d'origine, au
          plus tard 14 jours après avoir communiqué sa décision, à l'adresse qui lui est
          indiquée en réponse. Les frais de retour sont à sa charge. Sa responsabilité peut être
          engagée en cas de dépréciation résultant de manipulations autres que celles
          nécessaires pour établir la nature et les caractéristiques du produit.
        </p>
        <p>
          Le vendeur rembourse la totalité des sommes versées, frais de livraison initiaux
          inclus (à hauteur du tarif standard), dans les 14 jours suivant la notification de la
          rétractation, par le même moyen de paiement. Le remboursement peut être différé
          jusqu'à la réception des articles ou la preuve de leur expédition.
        </p>
        <p>À la place d'un remboursement, le Client peut demander un échange de taille.</p>
      </>
    ),
  },
  {
    title: "Garanties légales",
    body: (
      <>
        <p>
          Tous les articles bénéficient de la garantie légale de conformité (articles L217-3 et
          suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641
          et suivants du Code civil).
        </p>
        <p>
          Au titre de la garantie de conformité, le Client dispose de deux ans à compter de la
          délivrance pour agir ; tout défaut apparaissant dans ce délai est présumé exister au
          moment de la livraison. Il peut obtenir la réparation ou le remplacement de l'article,
          ou à défaut une réduction du prix ou la résolution de la vente. Au titre de la
          garantie des vices cachés, il dispose de deux ans à compter de la découverte du vice.
        </p>
        <p>
          En complément, en cas de défaut d'impression ou d'erreur de modèle, de couleur ou de
          taille de notre fait, il suffit d'envoyer une photo à {EMAIL} : l'article est réimprimé
          et réexpédié à nos frais, sans retour à effectuer.
        </p>
      </>
    ),
  },
  {
    title: "Propriété intellectuelle",
    body: (
      <p>
        Les motifs, visuels, textes et la marque Papillons des Sables sont protégés par le droit
        de la propriété intellectuelle. L'achat d'un t-shirt n'emporte aucune cession de droits :
        toute reproduction ou exploitation commerciale des motifs est interdite sans
        autorisation écrite.
      </p>
    ),
  },
  {
    title: "Données personnelles",
    body: (
      <>
        <p>
          Les données collectées (nom, adresse de livraison, e-mail, téléphone) sont nécessaires
          à l'exécution de la commande et sont traitées par le vendeur, responsable de
          traitement, sur le fondement du contrat. Elles sont transmises uniquement aux
          prestataires qui interviennent dans la commande : prestataire de paiement, ateliers de
          production et transporteurs. Certains de ces prestataires peuvent être établis hors de
          l'Union européenne ; ces transferts sont encadrés par des garanties appropriées.
        </p>
        <p>
          Les données de commande sont conservées pendant la durée nécessaire à la relation
          commerciale puis archivées pendant les durées légales (10 ans pour les pièces
          comptables). L'adresse e-mail inscrite à la lettre d'information n'est utilisée qu'à
          cette fin et peut être retirée à tout moment.
        </p>
        <p>
          Le Client dispose d'un droit d'accès, de rectification, d'effacement, de limitation,
          d'opposition et de portabilité, exerçable à {EMAIL}. Il peut introduire une
          réclamation auprès de la CNIL (cnil.fr).
        </p>
      </>
    ),
  },
  {
    title: "Médiation et litiges",
    body: (
      <>
        <p>
          En cas de difficulté, le Client est invité à contacter d'abord le vendeur à {EMAIL}.
          À défaut de solution amiable, il peut recourir gratuitement au médiateur de la
          consommation : <A>nom, adresse et site du médiateur</A> (article L612-1 du Code de la
          consommation).
        </p>
        <p>
          Les présentes CGV sont soumises au droit français. À défaut d'accord amiable, le litige
          est porté devant les juridictions compétentes, le Client pouvant saisir celle de son
          domicile. Le Client résidant hors de France conserve le bénéfice des dispositions
          impératives de la loi de son pays de résidence.
        </p>
      </>
    ),
  },
];

export default function CgvPage() {
  return (
    <div>
      <Section className="pt-14 pb-12">
        <div className="max-w-2xl">
          <p className="label rise rise-1">Informations légales</p>
          <h1 className="rise rise-2 mt-5 text-[clamp(2.3rem,5.5vw,3.6rem)]">
            Conditions générales de vente
          </h1>
          <p className="rise rise-3 mt-5 text-[0.9rem] text-graphite">
            Dernière mise à jour : {UPDATED}
          </p>
        </div>
      </Section>

      <Section className="pb-24">
        <div className="grid gap-14 lg:grid-cols-[220px_1fr]">
          <nav className="hidden lg:block">
            <ol className="sticky top-28 space-y-2 text-[0.82rem] text-graphite">
              {ARTICLES.map((a, i) => (
                <li key={a.title}>
                  <a href={`#art-${i + 1}`} className="hover:text-encre">
                    {i + 1}. {a.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#formulaire" className="hover:text-encre">
                  Formulaire de rétractation
                </a>
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl">
            {ARTICLES.map((a, i) => (
              <article
                key={a.title}
                id={`art-${i + 1}`}
                className="scroll-mt-28 border-t border-filet/70 py-9 first:border-t-0 first:pt-0"
              >
                <p className="label">Article {i + 1}</p>
                <h2 className="mt-3 text-[1.5rem]">{a.title}</h2>
                <div className="mt-5 space-y-4 text-[0.94rem] leading-relaxed text-graphite">
                  {a.body}
                </div>
              </article>
            ))}

            <article
              id="formulaire"
              className="scroll-mt-28 mt-4 border border-filet/70 bg-creme p-8"
            >
              <p className="label">Annexe</p>
              <h2 className="mt-3 text-[1.4rem]">Formulaire de rétractation</h2>
              <p className="mt-4 text-[0.88rem] text-graphite">
                À compléter et renvoyer à {EMAIL} uniquement si vous souhaitez vous rétracter.
              </p>
              <div className="mt-6 space-y-3 text-[0.92rem] leading-relaxed">
                <p>À l'attention de Papillons des Sables — {EMAIL}</p>
                <p>
                  Je vous notifie par la présente ma rétractation du contrat portant sur la vente
                  du bien ci-dessous :
                </p>
                <p className="text-graphite">Référence de commande : ……………………</p>
                <p className="text-graphite">Article(s) concerné(s) : ……………………</p>
                <p className="text-graphite">Commandé le / reçu le : ……………………</p>
                <p className="text-graphite">Nom du Client : ……………………</p>
                <p className="text-graphite">Adresse du Client : ……………………</p>
                <p className="text-graphite">Date : ……………………</p>
              </div>
            </article>
          </div>
        </div>
      </Section>
    </div>
  );
}
