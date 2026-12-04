"use client";

import { useState } from "react";
import { cabinLabels, custom, type Cabin } from "@/content/site";
import { cx } from "@/lib/format";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

const kinds = ["Fijo", "Desmontable", "Todavía no sé"];
const people = ["1 o 2", "3 o 4", "5 o más"];

function Choice({
    name,
    value,
    current,
    onPick,
    children,
  }: {
    name: string;
    value: string;
    current: string;
    onPick: (v: string) => void;
    children: React.ReactNode;
}) {
  return (
    <label
      className={cx(
        "focus-ring-within flex min-h-12 cursor-pointer items-center justify-center rounded-lg border-2 px-3 text-center text-[0.9375rem] font-semibold leading-tight transition-colors",
        current === value
          ? "border-amarillo bg-amarillo text-asfalto"
          : "border-white/25 text-white hover:border-white/60",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={current === value}
        onChange={() => onPick(value)}
        className="sr-only"
      />
      {children}
    </label>
  );
}

/**
 * Pedido guiado de un proyecto especial. No guarda ni manda nada por su
 * cuenta: arma el mensaje y lo abre en WhatsApp para que la persona lo envíe.
 */
export function CustomForm() {
  const [pickup, setPickup] = useState("");
  const [cabin, setCabin] = useState<Cabin | "">("");
  const [kind, setKind] = useState("");
  const [seats, setSeats] = useState("");
  const [use, setUse] = useState("");
  const [idea, setIdea] = useState("");

  const details = [
    pickup && `*Pick up:* ${pickup}`,
    cabin && `*Cabina:* ${cabinLabels[cabin].replace("Cabina ", "")}`,
    kind && `*Tipo:* ${kind}`,
    seats && `*Viajamos:* ${seats}`,
    use && `*Uso:* ${use}`,
    idea && `*La idea:* ${idea}`,
  ].filter((line): line is string => Boolean(line));

  const message = [messages.custom, "", ...details].join("\n").trim();

  return (
    <form
      className="space-y-7"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
      }}
    >
      <div>
        <label htmlFor="pc-pickup" className="label text-plata">
          Tu pick up
        </label>
        <input
          id="pc-pickup"
          className="field mt-2"
          placeholder="Marca, modelo y año"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          autoComplete="off"
        />
      </div>

      <fieldset>
        <legend className="label text-plata">Cabina</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(Object.keys(cabinLabels) as Cabin[]).map((c) => (
            <Choice key={c} name="pc-cabina" value={c} current={cabin} onPick={(v) => setCabin(v as Cabin)}>
              {cabinLabels[c]}
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label text-plata">¿Fijo o desmontable?</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {kinds.map((k) => (
            <Choice key={k} name="pc-tipo" value={k} current={kind} onPick={setKind}>
              {k}
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="label text-plata">¿Cuántos viajan?</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {people.map((k) => (
            <Choice key={k} name="pc-personas" value={k} current={seats} onPick={setSeats}>
              {k}
            </Choice>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="pc-uso" className="label text-plata">
          Para qué lo vas a usar
        </label>
        <select id="pc-uso" className="field mt-2" value={use} onChange={(e) => setUse(e.target.value)}>
          <option value="">Elegí una opción</option>
          {custom.uses.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="pc-idea" className="label text-plata">
          Contanos la idea
        </label>
        <textarea
          id="pc-idea"
          rows={4}
          className="field mt-2"
          placeholder="Qué necesitás que tenga, qué te gustaría cambiar de un modelo, medidas…"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-yellow w-full sm:w-auto">
        <WhatsAppIcon size={20} /> Enviar por WhatsApp
      </button>
      <p className="text-sm leading-relaxed text-white/60">
        Se abre WhatsApp con tu mensaje armado. Lo podés editar antes de enviarlo.
      </p>
    </form>
  );
}
