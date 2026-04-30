import { Button } from "@/components/ui/button";
import { Clock, Users, ChefHat } from "lucide-react";

/**
 * Design: Minimalismo Moderno com Foco em Tipografia
 * Paleta: Laranja Queimado (#D97706) + Chocolate Escuro (#5C2E0F)
 * 
 * Esta página exibe a receita de Bolo de Cenoura com Cobertura de Chocolate
 * utilizando hierarquia tipográfica clara, espaçamento generoso e elementos
 * visuais minimalistas que deixam a receita como protagonista.
 */

export default function Home() {
  const handleBomApetite = () => {
    alert("Bom apetite! Prepare o café!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ChefHat className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary">Receita Premium</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        {/* Recipe Header */}
        <section className="recipe-header">
          <h1 className="text-primary mb-4">Bolo de Cenoura com Cobertura de Chocolate</h1>
          <p className="recipe-subtitle">Uma receita clássica, fofinha e irresistível</p>
          
          {/* Recipe Meta Information */}
          <div className="recipe-meta">
            <div className="recipe-meta-item">
              <Clock className="w-5 h-5 text-primary" />
              <span>45 min de preparo</span>
            </div>
            <div className="recipe-meta-item">
              <Clock className="w-5 h-5 text-primary" />
              <span>35 min de forno</span>
            </div>
            <div className="recipe-meta-item">
              <Users className="w-5 h-5 text-primary" />
              <span>Rende 12 fatias</span>
            </div>
          </div>
        </section>

        {/* Recipe Image */}
        <section className="text-center">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop"
            alt="Bolo de Cenoura com Cobertura de Chocolate"
            className="recipe-image"
          />
        </section>

        {/* Ingredients Section */}
        <section>
          <h2>Ingredientes</h2>
          
          <h3 className="text-lg font-semibold text-secondary mt-6 mb-4">Para o Bolo:</h3>
          <ul className="ingredient-list">
            <li>3 cenouras médias raladas (aproximadamente 300g)</li>
            <li>2 xícaras de farinha de trigo (250g)</li>
            <li>1 xícara de açúcar (200g)</li>
            <li>3 ovos grandes</li>
            <li>1/2 xícara de óleo vegetal (120ml)</li>
            <li>2 colheres de chá de fermento em pó (10g)</li>
            <li>1 colher de chá de canela em pó (5g)</li>
            <li>1/2 colher de chá de noz-moscada ralada (2g)</li>
            <li>1 pitada de sal</li>
            <li>1 colher de chá de essência de baunilha (5ml)</li>
          </ul>

          <h3 className="text-lg font-semibold text-secondary mt-8 mb-4">Para a Cobertura de Chocolate:</h3>
          <ul className="ingredient-list">
            <li>200g de chocolate meio amargo picado</li>
            <li>1/2 xícara de leite integral (120ml)</li>
            <li>2 colheres de sopa de manteiga (30g)</li>
            <li>2 colheres de sopa de açúcar (25g)</li>
            <li>1 colher de sopa de mel (20ml)</li>
          </ul>
        </section>

        {/* Instructions Section */}
        <section>
          <h2>Modo de Preparo</h2>

          <h3 className="text-lg font-semibold text-secondary mt-6 mb-4">Preparação do Bolo:</h3>
          <ol className="instruction-list">
            <li>
              <strong>Pré-aqueça o forno</strong> a 180°C (350°F). Prepare uma forma redonda de 20cm de diâmetro, untando-a com manteiga e polvilhando com farinha. Reserve.
            </li>
            <li>
              <strong>Misture os ingredientes secos:</strong> Em uma tigela, peneire a farinha de trigo, o fermento em pó, a canela, a noz-moscada e o sal. Reserve.
            </li>
            <li>
              <strong>Bata os ovos com açúcar:</strong> Em outra tigela, bata os ovos com o açúcar até obter uma mistura clara e fofa (aproximadamente 3 minutos). Adicione a essência de baunilha.
            </li>
            <li>
              <strong>Incorpore o óleo:</strong> Despeje o óleo vegetal lentamente enquanto continua batendo, até incorporar completamente.
            </li>
            <li>
              <strong>Adicione a cenoura ralada:</strong> Misture a cenoura ralada à mistura de ovos com movimentos suaves, usando um batedor ou colher de silicone.
            </li>
            <li>
              <strong>Combine os ingredientes secos:</strong> Despeje a mistura de ingredientes secos sobre a mistura de ovos e cenoura. Misture com movimentos suaves até incorporar completamente, sem sobrecarregar a massa.
            </li>
            <li>
              <strong>Despeje na forma:</strong> Coloque a massa na forma preparada, alisando o topo com uma espátula.
            </li>
            <li>
              <strong>Asse no forno:</strong> Leve ao forno pré-aquecido por 35 a 40 minutos, até que um palito inserido no centro saia limpo. O bolo deve estar dourado.
            </li>
            <li>
              <strong>Esfrie:</strong> Deixe o bolo esfriar na forma por 10 minutos, depois desenforme e coloque em uma grade para esfriar completamente (aproximadamente 30 minutos).
            </li>
          </ol>

          <h3 className="text-lg font-semibold text-secondary mt-8 mb-4">Preparação da Cobertura:</h3>
          <ol className="instruction-list">
            <li>
              <strong>Aqueça o leite:</strong> Em uma panela pequena, aqueça o leite integral até começar a formar pequenas bolhas nas bordas (não deixe fervir).
            </li>
            <li>
              <strong>Derreta o chocolate:</strong> Coloque o chocolate picado em uma tigela resistente ao calor. Despeje o leite quente sobre o chocolate e deixe repousar por 2 minutos.
            </li>
            <li>
              <strong>Misture suavemente:</strong> Com um batedor ou colher, misture o chocolate e o leite até obter uma cobertura lisa e brilhante.
            </li>
            <li>
              <strong>Adicione manteiga e mel:</strong> Incorpore a manteiga e o mel, mexendo até que fiquem completamente integrados.
            </li>
            <li>
              <strong>Aplique a cobertura:</strong> Deixe a cobertura esfriar por 5 minutos (deve ficar em consistência de calda). Despeje sobre o bolo já completamente frio, deixando escorrer pelas laterais.
            </li>
            <li>
              <strong>Deixe firmar:</strong> Deixe a cobertura firmar em temperatura ambiente por 30 minutos, ou na geladeira por 15 minutos.
            </li>
          </ol>
        </section>

        {/* Tips Section */}
        <section className="mt-12 p-6 bg-card rounded-lg border border-border">
          <h2 className="mt-0">Dicas Importantes</h2>
          <ul className="ingredient-list">
            <li><strong>Cenoura fresca:</strong> Use cenouras frescas e de boa qualidade para melhor sabor e textura.</li>
            <li><strong>Temperatura dos ingredientes:</strong> Deixe os ovos e o leite em temperatura ambiente para melhor incorporação.</li>
            <li><strong>Não sobrecarregue:</strong> Misture a massa com movimentos suaves para manter o bolo fofinho.</li>
            <li><strong>Teste de ponto:</strong> Use um palito de madeira para verificar se o bolo está pronto.</li>
            <li><strong>Armazenamento:</strong> Guarde o bolo em recipiente fechado em temperatura ambiente por até 3 dias, ou na geladeira por até 5 dias.</li>
            <li><strong>Congelamento:</strong> O bolo pode ser congelado por até 2 meses sem a cobertura. Descongele em temperatura ambiente.</li>
          </ul>
        </section>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button 
            onClick={handleBomApetite}
            className="cta-button"
          >
            Bom apetite! Prepare o café!
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="recipe-footer bg-card border-t border-border mt-16">
        <div className="container py-8">
          <p>Receita de Bolo de Cenoura com Cobertura de Chocolate • Desenvolvido com ❤️ para os amantes de doces</p>
          <p className="text-xs mt-4">© 2026 Receita Premium. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
