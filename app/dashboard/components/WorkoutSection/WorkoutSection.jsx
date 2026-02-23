import React, { useState } from "react";
import "./WorkoutSection.css";

const WorkoutSection = ({ token }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ goal: "", startDate: "" });
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openWeeks, setOpenWeeks] = useState({});

  const toggleWeek = (index) => {
    setOpenWeeks((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const downloadICS = () => {
    if (!plan) return;
    let icsContent =
      "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//SportApp//WorkoutPlan//FR\nCALSCALE:GREGORIAN\nMETHOD:PUBLISH\n";
    const start = new Date(formData.startDate);

    plan.semaines.forEach((semaine, weekIdx) => {
      semaine.exercices.forEach((ex) => {
        const eventDate = new Date(start);
        const dayOffset =
          weekIdx * 7 +
          [
            "Lundi",
            "Mardi",
            "Mercredi",
            "Jeudi",
            "Vendredi",
            "Samedi",
            "Dimanche",
          ].indexOf(ex.jour);
        if (dayOffset >= 0) {
          eventDate.setDate(start.getDate() + dayOffset);
          const dateStr = eventDate
            .toISOString()
            .split("T")[0]
            .replace(/-/g, "");
          icsContent += "BEGIN:VEVENT\n";
          icsContent += `DTSTART;VALUE=DATE:${dateStr}\n`;
          icsContent += `SUMMARY:${ex.nom} (Sport)\n`;
          icsContent += `DESCRIPTION:${ex.description} - Durée: ${ex.duree} min\n`;
          icsContent += "END:VEVENT\n";
        }
      });
    });
    icsContent += "END:VCALENDAR";
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "mon_programme_sport.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generatePlan = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({
          token,
          message: `Génère un planning de sport pour l'objectif : ${formData.goal}. Début : ${formData.startDate}.`,
        }),
      });
      const data = await response.json();
      const parsedPlan = JSON.parse(data.message);
      setPlan(parsedPlan);
      setOpenWeeks({ 0: true });
      setStep(4);
    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="workout-generator-section">
      <div className="container-white-card">
        {/* ÉTAPE 1 */}
        {step === 1 && (
          <div className="step-content">
            <img
              src="/images/Calendrier.png"
              alt="Calendrier"
              className="step-icon"
            />
            <h2>Créez votre planning d'entraînement intelligent</h2>
            <p>
              Notre IA vous aide à bâtir un planning 100% personnalisé selon vos
              objectifs.
            </p>
            <button className="btn-main" onClick={() => setStep(2)}>
              Commencer
            </button>
          </div>
        )}

        {/* ÉTAPE 2 */}
        {step === 2 && (
          <div className="step-content">
            <img
              src="/images/Target.png"
              alt="Objectif"
              className="step-icon"
            />
            <h2>Quel est votre objectif principal ?</h2>
            <p>Choisissez l’objectif qui vous motive le plus</p>
            <label className="input-label">Objectif</label>
            <input
          
              className="input-field"
              type="text"
              placeholder=""
              value={formData.goal}
              onChange={(e) =>
                setFormData({ ...formData, goal: e.target.value })
              }
            />
            <div className="button-group">
              <button className="btn-main-small" onClick={() => setStep(3)}>
                Suivant
              </button>
            </div>
          </div>
        )}

        {/* ÉTAPE 3 */}
        {step === 3 && (
          <div className="step-content">
            <img
              src="/images/Calendrier.png"
              alt="Calendrier"
              className="step-icon"
            />
            <h2>Quand souhaitez vous commencer votre programme ?</h2>
            <p className="description3">Générer un programme d’une semaine à partir de la date de votre choix</p>
            
            <div className="input-label-container">
              <label>Date de début</label>
              <input
                className="input-field"
                type="date"
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
              />
            </div>
            <div className="button-group">
              <button className="btn-back" onClick={() => setStep(2)}>
                ←
              </button>
              <button
                className="btn-main"
                onClick={generatePlan}
                disabled={loading}
              >
                {loading ? "Génération..." : "Générer mon planning"}
              </button>
            </div>
          </div>
        )}

        {/* ÉTAPE 4 (Résultats) */}
        {step === 4 && plan && (
          <div className="plan-results">
            <div className="plan-header-title">
              <h2>Votre planning de la semaine</h2>
              <p>Important pour définir un programme adapté</p>
            </div>

            <div className="weeks-list">
              {plan.semaines.map((s, i) => (
                <div
                  key={i}
                  className={`week-accordion ${openWeeks[i] ? "open" : ""}`}
                >
                  <div className="week-header" onClick={() => toggleWeek(i)}>
                    <span>Semaine {s.numero}</span>
                    <button className="toggle-icon">
                      {openWeeks[i] ? "−" : "+"}
                    </button>
                  </div>

                  {openWeeks[i] && (
                    <div className="week-content">
                      {s.exercices.map((ex, j) => (
                        <div key={j} className="exercise-card">
                          <div className="ex-details">
                            <span className="ex-day">{ex.jour}</span>
                            <h4 className="ex-name">{ex.nom}</h4>
                            <p className="ex-desc">{ex.description}</p>
                          </div>
                          <div className="ex-duration-badge">{ex.duree}min</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="plan-actions">
              <button className="btn-download" onClick={downloadICS}>
                Télécharger
              </button>
              <button className="btn-regenerate" onClick={() => setStep(2)}>
                Regénérer un programme
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkoutSection;
