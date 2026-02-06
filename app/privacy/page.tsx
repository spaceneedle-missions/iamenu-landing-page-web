import { Bot, ArrowLeft, Shield, Eye, Lock, UserCheck, Mail, FileText } from "lucide-react"
import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between max-w-7xl">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-green-500 to-green-600">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">IA Menu</span>
          </Link>

          <Link
            href="/"
            className="flex items-center space-x-2 text-sm font-medium hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar ao início</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-green-600">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Política de Privacidade
          </h1>
          <p className="text-xl text-muted-foreground">
            Sua privacidade é importante para nós. Saiba como coletamos, usamos e protegemos suas informações.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Última atualização: {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            {/* Introdução */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-4">
                <FileText className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold m-0">1. Introdução</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                A <strong>TIAGO BARROSO OLIVEIRA CONSULTORIA EM TI LTDA - ME</strong>, inscrita no CNPJ sob o nº
                35.097.222/0001-59, doravante denominada <strong>IA Menu</strong>, está comprometida em proteger
                a privacidade e os dados pessoais de seus usuários. Esta Política de Privacidade descreve como
                coletamos, usamos, armazenamos e protegemos suas informações quando você utiliza nossos serviços
                de assistente virtual via WhatsApp.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Ao utilizar nossos serviços, você concorda com as práticas descritas nesta Política de Privacidade,
                em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e demais
                legislações aplicáveis.
              </p>
            </div>

            {/* Dados Coletados */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold m-0">2. Dados que Coletamos</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Para fornecer nossos serviços, podemos coletar os seguintes tipos de informações:
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">2.1 Dados fornecidos diretamente por você:</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Número de telefone do WhatsApp</li>
                <li>Nome de perfil do WhatsApp</li>
                <li>Mensagens enviadas durante a interação com o assistente</li>
                <li>Preferências alimentares e pedidos realizados</li>
                <li>Endereço de entrega (quando aplicável)</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3">2.2 Dados coletados automaticamente:</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Data e horário das interações</li>
                <li>Histórico de conversas com o assistente</li>
                <li>Informações técnicas de uso do serviço</li>
              </ul>
            </div>

            {/* Finalidade */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-4">
                <UserCheck className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold m-0">3. Finalidade do Tratamento de Dados</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Utilizamos seus dados pessoais para as seguintes finalidades:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Processar e gerenciar seus pedidos</li>
                <li>Fornecer informações sobre cardápio, preços e disponibilidade</li>
                <li>Personalizar recomendações com base em suas preferências</li>
                <li>Melhorar a qualidade do nosso assistente virtual</li>
                <li>Enviar confirmações e atualizações sobre pedidos</li>
                <li>Cumprir obrigações legais e regulatórias</li>
                <li>Prevenir fraudes e garantir a segurança do serviço</li>
              </ul>
            </div>

            {/* Compartilhamento */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-4">
                <Lock className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold m-0">4. Compartilhamento de Dados</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Seus dados pessoais poderão ser compartilhados apenas nas seguintes situações:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Com restaurantes parceiros:</strong> Para processar e entregar seus pedidos</li>
                <li><strong>Com prestadores de serviço:</strong> Empresas que nos auxiliam na operação do serviço,
                    como provedores de infraestrutura e processamento de pagamentos</li>
                <li><strong>Por obrigação legal:</strong> Quando exigido por lei, regulamentação ou ordem judicial</li>
                <li><strong>Com seu consentimento:</strong> Em outras situações, mediante sua autorização expressa</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                <strong>Não vendemos, alugamos ou comercializamos seus dados pessoais com terceiros para
                fins de marketing.</strong>
              </p>
            </div>

            {/* Segurança */}
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold m-0">5. Segurança dos Dados</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais
                contra acesso não autorizado, alteração, divulgação ou destruição. Isso inclui:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-4">
                <li>Criptografia de dados em trânsito e em repouso</li>
                <li>Controles de acesso restritos</li>
                <li>Monitoramento contínuo de segurança</li>
                <li>Treinamento de colaboradores sobre proteção de dados</li>
              </ul>
            </div>

            {/* Retenção */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">6. Retenção de Dados</h2>
              <p className="text-muted-foreground leading-relaxed">
                Mantemos seus dados pessoais apenas pelo tempo necessário para cumprir as finalidades para
                as quais foram coletados, incluindo obrigações legais, contratuais e regulatórias. O período
                de retenção pode variar dependendo do tipo de dado e da finalidade do tratamento.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Após o término do período de retenção, seus dados serão eliminados de forma segura ou
                anonimizados para fins estatísticos.
              </p>
            </div>

            {/* Direitos do Titular */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">7. Seus Direitos</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Em conformidade com a LGPD, você possui os seguintes direitos em relação aos seus dados pessoais:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Confirmação e acesso:</strong> Confirmar a existência de tratamento e acessar seus dados</li>
                <li><strong>Correção:</strong> Solicitar a correção de dados incompletos, inexatos ou desatualizados</li>
                <li><strong>Anonimização, bloqueio ou eliminação:</strong> Solicitar o tratamento adequado de dados
                    desnecessários ou excessivos</li>
                <li><strong>Portabilidade:</strong> Solicitar a transferência de seus dados para outro fornecedor</li>
                <li><strong>Eliminação:</strong> Solicitar a exclusão de dados tratados com seu consentimento</li>
                <li><strong>Informação:</strong> Ser informado sobre com quem compartilhamos seus dados</li>
                <li><strong>Revogação:</strong> Revogar seu consentimento a qualquer momento</li>
                <li><strong>Oposição:</strong> Opor-se ao tratamento em determinadas situações</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Para exercer qualquer um desses direitos, entre em contato conosco através dos canais
                indicados na seção &quot;Contato&quot;.
              </p>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">8. Cookies e Tecnologias Similares</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nosso site pode utilizar cookies e tecnologias similares para melhorar sua experiência de
                navegação, analisar o uso do site e personalizar conteúdo. Você pode configurar seu navegador
                para recusar cookies, porém isso pode afetar algumas funcionalidades do site.
              </p>
            </div>

            {/* Menores */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">9. Menores de Idade</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nossos serviços não são direcionados a menores de 18 anos. Não coletamos intencionalmente
                dados pessoais de menores. Se tomarmos conhecimento de que coletamos dados de um menor sem
                o consentimento dos pais ou responsáveis, tomaremos medidas para excluir essas informações.
              </p>
            </div>

            {/* Alterações */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">10. Alterações nesta Política</h2>
              <p className="text-muted-foreground leading-relaxed">
                Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas
                práticas ou por outros motivos operacionais, legais ou regulatórios. Recomendamos que você
                revise esta página regularmente. Alterações significativas serão comunicadas através de
                nossos canais de comunicação.
              </p>
            </div>

            {/* Contato */}
            <div className="mb-12 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <Mail className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold m-0">11. Contato</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Se você tiver dúvidas, solicitações ou reclamações relacionadas a esta Política de Privacidade
                ou ao tratamento de seus dados pessoais, entre em contato conosco:
              </p>
              <div className="bg-white p-4 rounded-lg border">
                <p className="font-semibold text-gray-900 mb-2">TIAGO BARROSO OLIVEIRA CONSULTORIA EM TI LTDA - ME</p>
                <p className="text-muted-foreground">CNPJ: 35.097.222/0001-59</p>
                <p className="text-muted-foreground">
                  E-mail: <a href="mailto:privacidade@iamenu.com.br" className="text-green-600 hover:underline">
                    privacidade@iamenu.com.br
                  </a>
                </p>
              </div>
            </div>

            {/* Legislação */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">12. Legislação Aplicável</h2>
              <p className="text-muted-foreground leading-relaxed">
                Esta Política de Privacidade é regida pelas leis da República Federativa do Brasil,
                especialmente pela Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
                Quaisquer disputas serão submetidas ao foro da comarca da sede da empresa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-green-500 to-green-600">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">IA Menu</span>
            </Link>

            <div className="flex items-center space-x-6 text-gray-400 text-sm">
              <Link href="/" className="hover:text-white transition-colors">
                Início
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Política de Privacidade
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <div className="space-y-1">
              <p>&copy; {new Date().getFullYear()} IA Menu. Todos os direitos reservados.</p>
              <p className="text-sm">TIAGO BARROSO OLIVEIRA CONSULTORIA EM TI LTDA - ME</p>
              <p className="text-sm">CNPJ: 35.097.222/0001-59</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
