import React, { useState } from 'react';
import "./WorkoutSection.css";

const WorkoutSection = ({ token }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ goal: '', startDate: '' });
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({
          token,
          message: `Génère un planning de sport pour l'objectif : ${formData.goal}. Début : ${formData.startDate}.`
        }),
      });
      const data = await response.json();
      setPlan(JSON.parse(data.message));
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
        
        {step === 1 && (
          <div className="step-content">
           <div className="icon-blue">
  <img 
    src="/images/Calendrier.png" 
    alt="Calendrier icon" 
    className="icon-image"
  />
</div>

            <h2>Créez votre planning d'entraînement intelligent</h2>
            <p>Notre IA vous aide à bâtir un planning 100% personnalisé selon vos objectifs.</p>
            <button className="btn-main" onClick={() => setStep(2)}>Commencer</button>
          </div>
        )}

    {step === 2 && (
  <div className="step-content">

    <div className="icon-blue">
      <img 
        src="/images/Target.png" 
        alt="Target icon"
        className="icon-image"
      />
    </div>

    <h2>Quel est votre objectif principal ?</h2>

    <input 
      className="input-field"
      type="text" 
      placeholder="Ex: Marathon, Perte de poids..." 
      onChange={(e) => 
        setFormData({ ...formData, goal: e.target.value })
      }
    />

    <button 
      className="btn-main" 
      onClick={() => setStep(3)}
    >
      Suivant
    </button>

  </div>
)}

        {step === 3 && (
          <div className="step-content">
              <img 
    src="/images/Calendrier.png" 
    alt="Calendrier icon" 
    className="icon-image"
  />
            <h2>Quand souhaitez-vous commencer ?</h2>
            <input 
              className="input-field"
              type="date" 
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
            />
            <button className="btn-main" onClick={generatePlan} disabled={loading}>
              {loading ? "Génération en cours..." : "Générer mon planning"}
            </button>
          </div>
        )}

        {step === 4 && plan && (
          <div className="plan-results">
            <h2>Votre planning personnalisé</h2>
            {plan.semaines.map((s, i) => (
              <div key={i} className="week-block">
                <h3>Semaine {s.numero}</h3>
                {s.exercices.map((ex, j) => (
                  <div key={j} className="exercise-row">
                    <div className="ex-info">
                      <strong>{ex.jour} : {ex.nom}</strong>
                      <span>{ex.description}</span>
                    </div>
                    <span className="ex-time">{ex.duree} min</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkoutSection;