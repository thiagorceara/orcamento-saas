"use client";

import { useState } from "react";
import jsPDF from "jspdf";

export default function Home() {
  const [logado, setLogado] = useState(false);
  const [email, setEmail] = useState("");

  const [cliente, setCliente] = useState("");
  const [telefone, setTelefone] = useState("");
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  const [orcamentos, setOrcamentos] = useState<any[]>([]);
  const [mostrarResumo, setMostrarResumo] = useState(false);

  function login() {
    if (!email) return alert("Digite um e-mail");
    setLogado(true);
  }

  function gerarOrcamento() {
    const novo = {
      id: Date.now(),
      cliente,
      telefone,
      descricao,
      valor,
      data: new Date().toLocaleString(),
    };

    setOrcamentos([novo, ...orcamentos]);
    setMostrarResumo(true);
  }

  function gerarPDF(orcamento: any) {
    const pdf = new jsPDF();

    pdf.setFontSize(18);
    pdf.text("ORÇAMENTO", 20, 20);

    pdf.setFontSize(12);
    pdf.text(`Cliente: ${orcamento.cliente}`, 20, 40);
    pdf.text(`Telefone: ${orcamento.telefone}`, 20, 50);
    pdf.text(`Serviço: ${orcamento.descricao}`, 20, 60);
    pdf.text(`Valor: R$ ${orcamento.valor}`, 20, 70);
    pdf.text("Validade: 7 dias", 20, 90);

    pdf.save("orcamento.pdf");
  }

  function enviarWhatsApp(orcamento: any) {
    const msg = `Olá ${orcamento.cliente}, segue o orçamento:\n\nServiço: ${orcamento.descricao}\nValor: R$ ${orcamento.valor}\nValidade: 7 dias`;
    const numero = orcamento.telefone.replace(/\D/g, "");
    window.open(
      `https://wa.me/55${numero}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }

  if (!logado) {
    return (
      <div style={{ padding: 40 }}>
        <h1>Login</h1>
        <input
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        <button onClick={login}>Entrar</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Gerador de Orçamentos</h2>
      <p>Logado como: {email}</p>

      <h3>Novo Orçamento</h3>

      <input placeholder="Cliente" value={cliente} onChange={e => setCliente(e.target.value)} /><br />
      <input placeholder="Telefone" value={telefone} onChange={e => setTelefone(e.target.value)} /><br />
      <input placeholder="Serviço" value={descricao} onChange={e => setDescricao(e.target.value)} /><br />
      <input placeholder="Valor" value={valor} onChange={e => setValor(e.target.value)} /><br /><br />

      <button onClick={gerarOrcamento}>Salvar Orçamento</button>

      <hr />

      <h3>Histórico</h3>

      {orcamentos.length === 0 && <p>Nenhum orçamento ainda</p>}

      {orcamentos.map((o) => (
        <div key={o.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <strong>{o.cliente}</strong> — R$ {o.valor}<br />
          <small>{o.data}</small><br /><br />
          <button onClick={() => gerarPDF(o)}>PDF</button>
          <button onClick={() => enviarWhatsApp(o)} style={{ marginLeft: 10 }}>
            WhatsApp
          </button>
        </div>
      ))}
    </div>
  );
}
