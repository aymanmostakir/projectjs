#include <iostream>
#include <vector>
#include <string>
using namespace std;

/*******************************************
 * Classes
 *******************************************/
class Auteur {
private:
    string nom;
    bool prime;
public:
    Auteur(string n, bool p = false) : nom(n), prime(p) {}
    Auteur(Auteur const&) = delete;

    string getNom() const { return nom; }
    bool getPrix() const { return prime; }
};

class Oeuvre {
private:
    string titre, langue;
    Auteur* auteur;
public:
    Oeuvre(string t, Auteur& a, string l) : titre(t), auteur(&a), langue(l) {}
    Oeuvre(Oeuvre const&) = delete;

    string getTitre() const { return titre; }
    Auteur& getAuteur() const { return *auteur; }
    string getLangue() const { return langue; }

    void affiche() const {
        cout << titre << ", " << auteur->getNom() << ", en " << langue << endl;
    }

    ~Oeuvre() {
        cout << "L'oeuvre \"" << titre << ", " << auteur->getNom()
             << ", en " << langue << "\" n'est plus disponible." << endl;
    }
};

class Exemplaire {
private:
    Oeuvre& livre;
public:
    Exemplaire(Oeuvre& l) : livre(l) {
        cout << "Nouvel exemplaire de : ";
        livre.affiche();
    }

    Exemplaire(Exemplaire const& copie) : livre(copie.livre) {
        cout << "Copie d'un exemplaire de : " << livre.getTitre()
             << ", " << livre.getAuteur().getNom()
             << ", en " << livre.getLangue() << endl;
    }

    Oeuvre& getOeuvre() { return livre; }

    void affiche() const {
        cout << "Exemplaire de : " << livre.getTitre()
             << ", " << livre.getAuteur().getNom()
             << ", en " << livre.getLangue() << endl;
    }

    ~Exemplaire() {
        cout << "Un exemplaire de \"" << livre.getTitre()
             << " , " << livre.getAuteur().getNom()
             << ", en " << livre.getLangue() << "\" a été jeté !" << endl;
    }
};

class Bibliotheque {
private:
    string bnom;
    vector<Exemplaire*> ex;
public:
    Bibliotheque(string n) : bnom(n) {
        cout << "La bibliothèque " << bnom << " est ouverte !" << endl;
    }

    string getNom() const { return bnom; }

    void stocker(Oeuvre& l, int n = 1) {
        for (int i = 0; i < n; i++) {
            Exemplaire* livre = new Exemplaire(l);
            ex.push_back(livre);
        }
    }

    int compter_exemplaires(Oeuvre& book) const {
        int sum = 0;
        for (auto& e : ex) {
            if (book.getTitre() == e->getOeuvre().getTitre()
                && book.getLangue() == e->getOeuvre().getLangue()) {
                sum++;
            }
        }
        return sum;
    }

    void lister_exemplaires(string l = "") const {
        for (auto& e : ex) {
            if (l.empty() || l == e->getOeuvre().getLangue()) {
                e->affiche();
            }
        }
    }

    void afficher_auteurs(bool avecPrix = false) const {
        vector<string> auteurs;
        for (auto& e : ex) {
            Auteur& a = e->getOeuvre().getAuteur();
            if (!avecPrix || a.getPrix()) {
                bool dejaVu = false;
                // Vérification manuelle des doublons
                for (auto& nom : auteurs) {
                    if (nom == a.getNom()) {
                        dejaVu = true;
                        break;
                    }
                }
                if (!dejaVu) {
                    auteurs.push_back(a.getNom());
                    cout << a.getNom() << endl;
                }
            }
        }
    }

    ~Bibliotheque() {
        cout << "La bibliothèque " << bnom << " ferme ses portes," << endl
             << "et détruit ses exemplaires :" << endl;
        for (auto& e : ex) {
            delete e; // ✅ libère mémoire et appelle le destructeur
        }
    }
};

/*******************************************
 * Ne rien modifier après cette ligne.
 *******************************************/
int main()
{
  Auteur a1("Victor Hugo"),
         a2("Alexandre Dumas"),
         a3("Raymond Queneau", true);

  Oeuvre o1("Les Misérables"           , a1, "français" ),
         o2("L'Homme qui rit"          , a1, "français" ),
         o3("Le Comte de Monte-Cristo" , a2, "français" ),
         o4("Zazie dans le métro"      , a3, "français" ),
         o5("The Count of Monte-Cristo", a2, "anglais" );

  Bibliotheque biblio("municipale");
  biblio.stocker(o1, 2);
  biblio.stocker(o2);
  biblio.stocker(o3, 3);
  biblio.stocker(o4);
  biblio.stocker(o5);

  cout << "La bibliothèque " << biblio.getNom()
       << " offre les exemplaires suivants :" << endl;
  biblio.lister_exemplaires();

  const string langue("anglais");
  cout << " Les exemplaires en "<< langue << " sont :" << endl;
  biblio.lister_exemplaires(langue);

  cout << " Les auteurs à succès sont :" << endl;
  biblio.afficher_auteurs(true);

  cout << " Il y a " << biblio.compter_exemplaires(o3) << " exemplaires de "
       << o3.getTitre() << endl;

  return 0;
}
