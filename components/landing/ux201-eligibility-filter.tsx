"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionHeading } from "@/components/landing/section-heading";

type Q1Value = "completed101" | "bootcamp" | "selfTaught" | "new";
type ExperienceValue = "under6" | "sixToOne" | "oneToTwo" | "overTwo";
type ResearchValue = "led" | "observed" | "follow" | "none";
type CommunicationValue = "regular" | "tried" | "needTo" | "no";
type EligibilityResult = "direct" | "review" | "ux101";

type FormState = {
  q1: Q1Value;
  experience: ExperienceValue;
  research: ResearchValue;
  communication: CommunicationValue;
  motivation: string;
};

const initialState: FormState = {
  q1: "completed101",
  experience: "under6",
  research: "none",
  communication: "no",
  motivation: "",
};

function evaluateEligibility(form: FormState): EligibilityResult {
  if (form.q1 === "completed101") {
    return "direct";
  }

  const hasOneYearOrMore = form.experience === "oneToTwo" || form.experience === "overTwo";
  const hasResearchExperience = form.research === "led" || form.research === "observed";
  const hasCommunicationExperience = form.communication === "regular" || form.communication === "tried";
  const isVeryEarlyStage = form.experience === "under6" && form.research === "none";

  if (hasOneYearOrMore && hasResearchExperience && hasCommunicationExperience) {
    return "review";
  }

  if (isVeryEarlyStage) {
    return "ux101";
  }

  return "review";
}

export function UX201EligibilityFilter() {
  const [form, setForm] = useState<FormState>(initialState);
  const [result, setResult] = useState<EligibilityResult | null>(null);
  const [intentSent, setIntentSent] = useState(false);

  const isDirectFlow = form.q1 === "completed101";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIntentSent(false);
    setResult(evaluateEligibility(form));
  };

  const sendDemoIntent = () => {
    setIntentSent(true);
  };

  return (
    <section className="section" id="uygunluk-filtresi">
      <div className="container filter">
        <SectionHeading
          eyebrow="Giris filtresi"
          title="UX 201 icin ayri uygunluk akisi"
          description="Bu alan UX 201 sayfasinda ayri bir karar noktasi olarak calisir. Amaci elemek degil, dogru seviyeye hizli ve guvenli yonlendirme yapmaktir."
        />

        <div className="filter__intro">
          <article className="filter__form">
            <h3>Neden bu form var?</h3>
            <p className="body-copy">
              UX 201, aktif UX pratigi olan ya da UX 101 zeminini tamamlamis katilimcilar icin tasarlandi.
              Formun sonucu uc olasilik uretir: direkt uygun, egitmen onayi gerekir veya once UX 101 onerilir.
            </p>
          </article>
          <article className="filter__result">
            <span className="card__eyebrow">Akis mantigi</span>
            <ul className="bullet-list">
              <li>UX 101 tamamlandiysa dogrudan kayit adimina gecilir.</li>
              <li>Deneyim karisiksa egitmen onayi akisi devreye girer.</li>
              <li>Temel zemin eksikse UX 101 yonlendirmesi gosterilir.</li>
            </ul>
          </article>
        </div>

        <div className="filter__intro">
          <form className="filter__form" onSubmit={handleSubmit}>
            <fieldset className="form-question">
              <legend>1. UX 101 veya esdeger bir program tamamladin mi?</legend>
              <label className="option">
                <input
                  checked={form.q1 === "completed101"}
                  name="q1"
                  onChange={() => setForm((current) => ({ ...current, q1: "completed101" }))}
                  type="radio"
                />
                <span>Evet, UX 101 tamamladim.</span>
              </label>
              <label className="option">
                <input
                  checked={form.q1 === "bootcamp"}
                  name="q1"
                  onChange={() => setForm((current) => ({ ...current, q1: "bootcamp" }))}
                  type="radio"
                />
                <span>Hayir, ama baska bir UX egitimi veya bootcamp aldim.</span>
              </label>
              <label className="option">
                <input
                  checked={form.q1 === "selfTaught"}
                  name="q1"
                  onChange={() => setForm((current) => ({ ...current, q1: "selfTaught" }))}
                  type="radio"
                />
                <span>Hayir, kendi kendime ogrendim veya is deneyimimden geliyor.</span>
              </label>
              <label className="option">
                <input
                  checked={form.q1 === "new"}
                  name="q1"
                  onChange={() => setForm((current) => ({ ...current, q1: "new" }))}
                  type="radio"
                />
                <span>Hayir, UX&apos;e yeni basliyorum.</span>
              </label>
            </fieldset>

            {!isDirectFlow ? (
              <>
                <fieldset className="form-question">
                  <legend>2. UX tasarimi veya arastirmasinda ne kadar aktif deneyimin var?</legend>
                  {[
                    ["under6", "6 aydan az veya hic yok"],
                    ["sixToOne", "6 ay - 1 yil"],
                    ["oneToTwo", "1 - 2 yil"],
                    ["overTwo", "2 yildan fazla"],
                  ].map(([value, label]) => (
                    <label className="option" key={value}>
                      <input
                        checked={form.experience === value}
                        name="experience"
                        onChange={() =>
                          setForm((current) => ({
                            ...current,
                            experience: value as ExperienceValue,
                          }))
                        }
                        type="radio"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>

                <fieldset className="form-question">
                  <legend>3. Daha once arastirma veya usability testi deneyimin oldu mu?</legend>
                  {[
                    ["led", "Evet, bizzat yuruttum"],
                    ["observed", "Evet, gozlemledim ama kendim yapmadim"],
                    ["follow", "Hayir, ama konuyu takip ediyorum"],
                    ["none", "Hayir"],
                  ].map(([value, label]) => (
                    <label className="option" key={value}>
                      <input
                        checked={form.research === value}
                        name="research"
                        onChange={() =>
                          setForm((current) => ({
                            ...current,
                            research: value as ResearchValue,
                          }))
                        }
                        type="radio"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>

                <fieldset className="form-question">
                  <legend>4. Bir tasarim kararini gerekcesiyle anlatmayi denedin mi?</legend>
                  {[
                    ["regular", "Evet, duzenli olarak yapiyorum"],
                    ["tried", "Evet, bir iki kez denedim"],
                    ["needTo", "Hayir, ama yapmam gerekiyor"],
                    ["no", "Hayir"],
                  ].map(([value, label]) => (
                    <label className="option" key={value}>
                      <input
                        checked={form.communication === value}
                        name="communication"
                        onChange={() =>
                          setForm((current) => ({
                            ...current,
                            communication: value as CommunicationValue,
                          }))
                        }
                        type="radio"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>
              </>
            ) : null}

            <div className="form-question">
              <label htmlFor="motivation">
                <span>5. Bu programa neden katilmak istiyorsun? Hangi somut sorunu cozmek istiyorsun?</span>
              </label>
              <textarea
                className="textarea"
                id="motivation"
                onChange={(event) =>
                  setForm((current) => ({ ...current, motivation: event.target.value }))
                }
                placeholder="1-3 cumleyle yazabilirsin."
                value={form.motivation}
              />
            </div>

            <div className="hero__actions">
              <button className="button button--primary" type="submit">
                Uygunlugumu goster
              </button>
              <button
                className="button button--ghost"
                onClick={() => {
                  setForm(initialState);
                  setResult(null);
                  setIntentSent(false);
                }}
                type="button"
              >
                Formu sifirla
              </button>
            </div>
          </form>

          <aside className="filter__result" aria-live="polite">
            {result === null ? (
              <div className="result-card">
                <span className="result-badge result-badge--review">Beklemede</span>
                <h3>Sonuc burada gorunecek</h3>
                <p className="body-copy">
                  Formu gonderdiginde bu panel, UX 201 icin hangi akisa gectigini ve sonraki adimi
                  gosterecek.
                </p>
              </div>
            ) : null}

            {result === "direct" ? (
              <div className="result-card">
                <span className="result-badge result-badge--direct">Direkt uygun</span>
                <h3>Harika, UX 201 icin uygunsun.</h3>
                <p className="body-copy">
                  Asagidaki demo butonu, backend baglanmadan ilk surumde kayit niyetini toplamak icin
                  calisir.
                </p>
                <div className="hero__actions">
                  <button className="button button--primary" onClick={sendDemoIntent} type="button">
                    Kayit niyetimi birak
                  </button>
                  <Link className="button button--secondary" href="#cta">
                    Kayit detaylarina git
                  </Link>
                </div>
                {intentSent ? (
                  <p className="body-copy">
                    Demo kayit niyeti alindi. Gercek entegrasyonda bu adim form veya odeme akisina
                    baglanacak.
                  </p>
                ) : null}
              </div>
            ) : null}

            {result === "review" ? (
              <div className="result-card">
                <span className="result-badge result-badge--review">Egitmen onayi gerekir</span>
                <h3>Deneyimin umut verici; son karar egitmen incelemesiyle netlesir.</h3>
                <p className="body-copy">
                  Bu akista 48 saat icinde geri donus verilecek bir ara durum kullaniyoruz. Ilk surumde
                  buton sadece demo durumunu degistirir.
                </p>
                <div className="hero__actions">
                  <button className="button button--primary" onClick={sendDemoIntent} type="button">
                    Bilgilerimi egitmene gonder
                  </button>
                </div>
                {intentSent ? (
                  <p className="body-copy">
                    Demo gonderim kaydedildi. Gercek surumde bu cevaplar egitmene iletilip durum e-posta
                    ile bildirilecek.
                  </p>
                ) : null}
              </div>
            ) : null}

            {result === "ux101" ? (
              <div className="result-card">
                <span className="result-badge result-badge--redirect">UX 101 onerilir</span>
                <h3>UX 201 su an icin erken olabilir.</h3>
                <p className="body-copy">
                  Daha verimli bir deneyim icin once UX 101 ile zemini kurmak daha dogru olur. Oradan
                  sonra UX 201 gecisi cok daha akici olur.
                </p>
                <div className="hero__actions">
                  <Link className="button button--primary" href="/ux-101">
                    UX 101 sayfasina git
                  </Link>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
