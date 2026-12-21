// A apresentação usa apenas quadros didáticos predefinidos.
// Não há cadastro real, banco de dados ou execução de C pelo navegador.
export const cars = {
 A:{id:101,model:'Fiat Argo',daily:110,status:'D',year:2023},
 B:{id:102,model:'Hyundai HB20',daily:135,status:'L',year:2024},
 C:{id:103,model:'Chevrolet Onix',daily:150,status:'D',year:2024},
 D:{id:104,model:'Volkswagen Polo',daily:180,status:'D',year:2022},
 X:{id:105,model:'Honda City',daily:125,status:'D',year:2025},
 M:{id:106,model:'Renault Kwid',daily:90,status:'M',year:2023},
};
const A=['A','B','C','D',null,null];
const empty=[null,null,null,null,null,null];
const F=(label,note,line='',extra={})=>({label,note,line,...extra});
const mem=(qtd,slots=A,extra={})=>({qtd,slots:[...slots],...extra});
const L=(id,group,title,subtitle,file,signature,visual,frames,summary)=>({id,group,title,subtitle,file,signature,visual,frames,summary});
const h='ListaVeiculo.h',c='ListaVeiculo.c',m='main.c';
const structSteps=[
 ['id_veiculo','int id_veiculo;','101','int','Identificador numérico único; a busca usa esse campo, não o índice.'],
 ['modelo','char modelo[40];','Fiat Argo','char[40]','Vetor de 40 chars, com até 39 bytes de texto e o terminador \\0. O modelo pode conter espaços.'],
 ['valor_diaria','float valor_diaria;','110.00','float','Valor real da locação diária. É o campo usado na comparação com o teto do relatório.'],
 ['situacao','char situacao;',"'D'",'char','Um único caractere: D = disponível; L = locado; M = manutenção.'],
 ['ano_fabricacao','int ano_fabricacao;','2023','int','Ano em formato inteiro. O registro tem exatamente cinco atributos.'],
];
function insert(pos,label){
 const s=[...A], q=4, fs=[
  F(   'Inserção ' + label,   'Chamada: insere_lista(li, ' + pos + ', veic); A posição informa onde o registro completo será inserido.',   'int insere_lista(',   mem(q,s,{     pos,     extra:'veic = 105',     incoming:'X',     expr:'insere_lista(li, ' + pos + ', veic);'   }) ),
  F('Validar a lista','li não é NULL e qtd = 4 é menor que MAX = 100.','if (li == NULL || lista_cheia(li))',mem(q,s,{pos,extra:'4 < 100',incoming:'X'})),
 ];
 let p=pos;
 if(pos===-1){p=q;fs.push(F('Converter -1 em índice final','-1 é a convenção do programa. pos = qtd = 4.','if (pos == -1)',mem(q,s,{pos:p,incoming:'X'})));}
 fs.push(F('Validar a posição','O índice de inserção deve estar entre 0 e qtd, inclusive.','if (pos < 0 || pos > li->qtd)',mem(q,s,{pos:p,extra:'0 ≤ pos ≤ 4',incoming:'X'})),
 F('Verificar ID único','A busca pelo ID 105 retorna -1. Logo, o ID ainda não existe.','if (busca_por_veiculo',mem(q,s,{pos:p,extra:'busca = -1',incoming:'X'})));
 if(p===q){fs.push(F('O laço não executa','i = 4. Como i > pos é falso, ninguém precisa mudar de lugar.','for (int i = li->qtd;',mem(q,s,{pos:p,i:q,extra:'4 > 4 = falso',incoming:'X'})));}
 for(let i=q;i>p;i--){
  fs.push(F('Testar o laço','i = '+i+' e '+i+' > '+p+' é verdadeiro. A próxima cópia preserva o registro de origem.','for (int i = li->qtd;',mem(q,s,{pos:p,i,extra:i+' > '+p+' = verdadeiro',incoming:'X',from:i-1,to:i})));
  s[i]=s[i-1];
  fs.push(F('Deslocar para a direita','Copia a struct inteira de dados['+(i-1)+'] para dados['+i+']. O original ainda existe temporariamente.','li->dados[i] = li->dados[i - 1];',mem(q,s,{pos:p,i,expr:'dados['+i+'] = dados['+(i-1)+']',incoming:'X',from:i-1,to:i,move:true})));
 }
 if(p<q)fs.push(F('Encerrar o laço','i chegou a pos. A condição i > pos tornou-se falsa.','for (int i = li->qtd;',mem(q,s,{pos:p,i:p,extra:p+' > '+p+' = falso',incoming:'X'})));
 s[p]='X';
 fs.push(F('Gravar o novo veículo','O ID 105 é copiado para o índice '+p+'. Todos os cinco atributos são gravados.','li->dados[pos] = veic;',mem(q,s,{pos:p,to:p,write:true,incoming:'X',expr:'dados['+p+'] = veic'})),
 F('Atualizar qtd','Incrementa a quantidade de registros válidos de 4 para 5.','li->qtd++;',mem(5,s,{pos:p,to:p,extra:'qtd = 4 + 1'})),
 F('Retornar sucesso','A lista foi alterada. Retorno 1 indica que a operação terminou com sucesso.','return 1;',mem(5,s,{pos:p,ret:'1'})));
 return L('ins'+label,'Inserção','Inserção '+label,'Shift à direita · '+(pos===-1?'sem deslocamento':pos===0?'todos os registros':'apenas a partir do índice escolhido'),c,'int insere_lista(','memory',fs,'A cópia começa no fim para preservar os dados. O shift custa O(n) no pior caso e O(1) ao inserir no final; a busca de ID único torna a inserção completa O(n).');
}
function removal(pos,label){
 const s=[...A],q=4;
 const fs=[F(   'Remoção ' + label,   'Chamada: remove_lista(li, ' +     (pos===3 ? 'li->qtd - 1' : pos) +     '); A posição determina qual registro será removido.',   'int remove_lista(',   mem(q,s,{     pos,     to:pos,     expr:'remove_lista(li, ' +       (pos===3 ? 'li->qtd - 1' : pos) + ');'   }) ),
 F('Validar lista','A lista existe e qtd = 4 não é zero.','if (li == NULL || lista_vazia(li))',mem(q,s,{pos})),
 F('Validar posição','pos precisa estar entre 0 e qtd - 1. O índice '+pos+' é válido.','if (pos < 0 || pos >= li->qtd)',mem(q,s,{pos,to:pos,extra:'0 ≤ pos < 4'}))];
 for(let i=pos;i<q-1;i++){
  fs.push(F('Testar o laço','i = '+i+' e '+i+' < 3. Existe vizinho à direita.','for (int i = pos;',mem(q,s,{pos,i,from:i+1,to:i,extra:i+' < 3 = verdadeiro'})));
  s[i]=s[i+1];
  fs.push(F('Deslocar para a esquerda','Copia a struct de dados['+(i+1)+'] para dados['+i+'], fechando o espaço.','li->dados[i] = li->dados[i + 1];',mem(q,s,{pos,i,from:i+1,to:i,move:true,expr:'dados['+i+'] = dados['+(i+1)+']'})));
 }
 fs.push(F('Encerrar o laço','i = 3. A condição i < qtd - 1 fica falsa. '+(pos===3?'Nenhuma cópia foi necessária.':'A última cópia ficará fora da parte válida.'),'for (int i = pos;',mem(q,s,{pos,i:3,extra:'3 < 3 = falso'})),
 F('Diminuir a quantidade','qtd passa de 4 para 3. O conteúdo na posição 3 pode continuar na memória, mas não pertence à lista.','li->qtd--;',mem(3,s,{pos,extra:'qtd = 4 - 1'})),
 F('Retornar sucesso','Retorno 1. Os índices válidos agora são 0, 1 e 2.','return 1;',mem(3,s,{pos,ret:'1'})));
 return L('rem'+label,'Remoção','Remoção '+label,'Shift à esquerda · '+(pos===3?'sem deslocamento':'fechamento do espaço'),c,'int remove_lista(','memory',fs,'O shift ocorre da esquerda para a direita. Remover do último índice custa O(1); do início ou meio pode custar O(n).');
}
const statFrames=(kind,qtd,slots=A)=> {
 const cond=kind==='vazia'?'li->qtd == 0':'li->qtd == MAX',ret=kind==='vazia'?Number(qtd===0):Number(qtd===100);
 return [
  F('Receber o ponteiro','A função recebe Lista *li. Não percorre o vetor.','int lista_'+kind+'(',mem(qtd,slots)),
  F('Verificar li','li != NULL é verdadeiro. Por curto-circuito, só então lê qtd.','return li != NULL &&',mem(qtd,slots,{extra:'li != NULL = verdadeiro'})),
  F('Comparar qtd',cond+' é '+(ret?'verdadeira':'falsa')+'.','return li != NULL &&',mem(qtd,slots,{extra:'qtd = '+qtd+'; '+(ret?'verdadeiro':'falso')})),
  F('Devolver o resultado','Em C, uma expressão lógica produz 1 quando verdadeira e 0 quando falsa.','return li != NULL &&',mem(qtd,slots,{ret:String(ret)}))
 ];
};
const reportSlots=['A','B','C','D','M',null];
const reportFrames=[
 F('Receber a lista e o teto','O exemplo usa teto_diaria = 150.00 e cinco veículos.','void relatorio_frota_economica(',mem(5,reportSlots,{extra:'teto = R$ 150',output:[]})),
 F('Validar e inicializar','li é válido. encontrados começa em zero.','int encontrados = 0;',mem(5,reportSlots,{extra:'encontrados = 0',output:[]}))
];
let output=[];
for(let i=0;i<5;i++){
 const v=cars[reportSlots[i]],available=v.status==='D',price=v.daily<=150;
 reportFrames.push(F('Verificar situação','Veículo '+v.id+': situacao = '+v.status+'. '+(available?'É disponível.':'Não é disponível; && faz curto-circuito e o teste de preço não precisa ocorrer.'),"li->dados[i].situacao == 'D'",mem(5,reportSlots,{i,to:i,extra:'encontrados = '+output.length,check:[available?'Verdadeiro':'Falso','Ainda não avaliado'],output:[...output]})));
 if(available)reportFrames.push(F('Comparar valor da diária','R$ '+v.daily+' ≤ R$ 150? '+(price?'Sim, passa no filtro.':'Não, excede o teto.'),'li->dados[i].valor_diaria <= teto_diaria',mem(5,reportSlots,{i,to:i,check:['Verdadeiro',price?'Verdadeiro':'Falso'],output:[...output]})));
 if(available&&price){
  output.push(v.id+' · '+v.model+' · R$ '+v.daily);
  reportFrames.push(F('Incluir no relatório','Ambas as condições são verdadeiras. Imprime o veículo e incrementa encontrados.','encontrados++;',mem(5,reportSlots,{i,to:i,check:['Verdadeiro','Verdadeiro'],extra:'encontrados = '+output.length,output:[...output]})));
 }else reportFrames.push(F('Não incluir','Ao menos uma condição é falsa. O registro continua na lista, mas não entra no relatório.','for (int i = 0;',mem(5,reportSlots,{i,to:i,check:[available?'Verdadeiro':'Falso',available?'Falso':'Não avaliado'],output:[...output]})));
}
reportFrames.push(F('Concluir relatório','O laço terminou; encontrados = '+output.length+'. O vetor continua igual. A diária de 150 é incluída por causa de <=.','if (encontrados == 0)',mem(5,reportSlots,{i:5,extra:'encontrados = '+output.length,output:[...output]})));
export const lessons=[
 L('architecture','Fundamentos','Arquitetura modular','Três arquivos C, um programa',h,'FULL','files',[
  F('Conhecer o contrato','ListaVeiculo.h define MAX, estruturas e protótipos. Os arquivos .c incluem esse cabeçalho.','#ifndef LISTA_VEICULO_H',{fileFocus:h}),
  F('Implementar as operações','ListaVeiculo.c contém os algoritmos do TAD, como a inserção, remoção e busca.','',{fileFocus:c}),
  F('Controlar o fluxo','main.c apresenta um menu switch/case, lê entradas e invoca as funções.','',{fileFocus:m}),
  F('Compilar e ligar','O compilador transforma os arquivos .c em código objeto e o linker resolve as chamadas. A interface React apenas ilustra esse fluxo.','',{fileFocus:'programa'})
 ],'Cabeçalho = contrato; implementação = algoritmos; main = interação.'),
 L('guards','Fundamentos','Header guards e MAX','Proteção e capacidade do vetor',h,'FULL','files',[
  F('Testar a macro','Se LISTA_VEICULO_H ainda não foi definida, o pré-processador entra no bloco.','#ifndef LISTA_VEICULO_H',{fileFocus:h}),
  F('Definir a macro','A segunda inclusão do cabeçalho encontra a macro já definida e não repete as declarações.','#define LISTA_VEICULO_H',{fileFocus:h}),
  F('Fixar a capacidade','MAX 100 é uma constante de pré-processamento. O vetor contém espaço para 100 structs.','#define MAX 100',{fileFocus:h}),
  F('Fechar o bloco','endif encerra a proteção. Não é uma condição de execução do programa.','#endif',{fileFocus:h})
 ],'As diretivas são processadas antes da compilação.'),
 L('veiculo','Fundamentos','Struct Veiculo','Os cinco atributos explicados individualmente',h,'typedef struct {','record',[
  F('Definir o tipo','typedef struct reúne dados heterogêneos sob o nome Veiculo.','typedef struct {',{field:-1}),
  ...structSteps.map(([name,line,value,type,note],i)=>F(name,note,line,{field:i,extra:type+' · '+value})),
  F('Registro completo','Cada posição do vetor guarda uma struct Veiculo inteira. A cópia de uma struct copia todos os cinco atributos.','} Veiculo;',{field:5})
 ],'int, char[], float e char são os tipos utilizados; int aparece em dois campos.'),
 L('lista','Fundamentos','Struct Lista e memória','qtd, dados[MAX] e ponteiro li',h,'struct lista {','memory',[
  F('Definir a lista','struct lista reúne o contador e o vetor de registros.','struct lista {',mem(0,empty)),
  F('Contador qtd','qtd informa quantos veículos estão válidos. Não é a capacidade máxima.','int qtd;',mem(4,A,{extra:'qtd = 4'})),
  F('Vetor de structs','dados[MAX] reserva posições contíguas de 0 a 99. O desenho mostra os primeiros seis índices e o último.','Veiculo dados[MAX];',mem(4,A,{extra:'MAX = 100'})),
  F('Definir o alias Lista','typedef struct lista Lista permite usar o nome Lista nas funções.','typedef struct lista Lista;',mem(4,A,{extra:'Lista *li'})),
  F('Acessar um elemento','li->dados[2].modelo acessa a string Chevrolet Onix. li-> é equivalente a (*li).','Veiculo dados[MAX];',mem(4,A,{i:2,to:2,expr:'li->dados[2].modelo'}))
 ],'A capacidade é fixa; somente a quantidade lógica varia.'),
 L('cria','Memória','cria_lista()','Reserva e inicialização no heap',c,'Lista *cria_lista','memory',[
  F('Entrar na função','A função retorna Lista*, um endereço de memória.','Lista *cria_lista', {pointer:'Ainda não alocado'}),
  F('Alocar memória','malloc(sizeof *li) solicita espaço para a struct Lista inteira, incluindo os 100 registros.','malloc(sizeof *li)',{pointer:'li → bloco alocado',qtd:'indefinido',slots:empty}),
  F('Testar o retorno','Se malloc retornar NULL, o bloco de inicialização é ignorado. Aqui a alocação foi bem-sucedida.','if (li != NULL)',{pointer:'li != NULL',qtd:'indefinido',slots:empty}),
  F('Inicializar qtd','li->qtd = 0. O vetor não foi inicializado e nenhum registro é válido.','li->qtd = 0;',mem(0,empty,{pointer:'li → Lista'})),
  F('Retornar o endereço','O main recebe o ponteiro para a lista recém-criada. Se malloc falhar, recebe NULL.','return li;',mem(0,empty,{ret:'endereço de Lista'}))
 ],'malloc aloca dinamicamente a struct; o array dentro dela é estático em tamanho.'),
 L('libera','Memória','libera_lista()','Devolução do bloco alocado',c,'void libera_lista','memory',[
  F('Receber o endereço','li aponta para a memória anteriormente reservada por malloc.','void libera_lista',mem(4,A)),
  F('Liberar o bloco','free(li) devolve todo o espaço da Lista, inclusive dados[MAX].','free(li);',{pointer:'Bloco liberado'}),
  F('Após a chamada','O main coloca seu próprio ponteiro li = NULL. Não acesse dados após free.','free(li);',{pointer:'li = NULL no main',extra:'Sem retorno (void)'})
 ],'free não altera automaticamente o ponteiro original do chamador.'),
 L('tamanho','Consultas','tamanho_lista()','Acesso direto a qtd — O(1)',c,'int tamanho_lista','memory',[
  F('Receber li','Existe uma lista com quatro registros válidos. Não é necessário contar todos os elementos.','int tamanho_lista',mem(4,A)),
  F('Verificar NULL','O operador ternário escolhe -1 se li == NULL. Neste exemplo o ponteiro é válido.','return li == NULL ? -1',mem(4,A,{extra:'li == NULL = falso'})),
  F('Consultar qtd','Lê o campo li->qtd diretamente da struct.','li->qtd;',mem(4,A,{to:null,extra:'li->qtd = 4'})),
  F('Retornar 4','O valor é devolvido ao chamador. O vetor não é alterado.','return li == NULL',mem(4,A,{ret:'4'}))
 ],'Custo constante O(1); ponteiro inválido retorna -1.'),
 L('vazia','Consultas','lista_vazia()','A condição qtd == 0',c,'int lista_vazia','memory',[
  ...statFrames('vazia',0,empty),
  F('Contraprova','Com quatro registros a condição qtd == 0 é falsa e retorna 0.','return li != NULL &&',mem(4,A,{ret:'0',extra:'4 == 0 → falso'}))
 ],'O retorno é 1 (vazia) ou 0 (não vazia/ponteiro NULL neste código).'),
 L('cheia','Consultas','lista_cheia()','A condição qtd == MAX',c,'int lista_cheia','memory',[
  ...statFrames('cheia',100,['A','B','C','D','X','M']),
  F('Contraprova','Com qtd = 4 ainda há posições livres. A função retorna 0.','return li != NULL &&',mem(4,A,{ret:'0',extra:'4 == 100 → falso'}))
 ],'O retorno é 1 (cheia) ou 0 (não cheia/ponteiro NULL neste código).'),
 insert(0,'no início'),insert(2,'no meio'),insert(-1,'no final'),
 removal(0,'no início'),removal(1,'no meio'),removal(3,'no final'),
 L('limits','Operações','Validações de limites','Impedir operações inválidas',c,'int insere_lista(','memory',[
  F('Lista cheia','qtd = MAX. Não existe índice 100 no vetor. A inserção retorna 0 antes de alterar qualquer dado.','if (li == NULL || lista_cheia(li))',mem(100,['A','B','C','D','X','M'],{ret:'0'})),
  F('Índice de inserção inválido','Em uma lista com qtd = 4, pos = 7 é inválida.','if (pos < 0 || pos > li->qtd)',mem(4,A,{pos:7,ret:'0'})),
  F('ID repetido','O ID 101 já está no índice 0. A comparação com -1 impede a duplicidade.','if (busca_por_veiculo',mem(4,A,{to:0,ret:'0',extra:'busca(101) = 0'})),
  F('Remoção no vazio','lista_vazia(li) retorna 1. A remoção termina com 0, sem acessar dados[0].','if (li == NULL || lista_vazia(li))',mem(0,empty,{ret:'0',codeSignature:'int remove_lista('})),
  F('Índice de remoção inválido','pos == qtd não é válido para remover. Retorna 0.','if (pos < 0 || pos >= li->qtd)',mem(4,A,{pos:4,ret:'0',codeSignature:'int remove_lista('}))
 ],'As verificações ocorrem antes de acessar ou deslocar dados.'),
 L('busca','Operações','busca_por_veiculo()','Busca linear por chave primária',c,'int busca_por_veiculo','memory',[
  F('Receber ID 103','A função vai procurar o ID 103, não a posição 103.','int busca_por_veiculo',mem(4,A,{extra:'id_veiculo = 103'})),
  F('Verificar li','O ponteiro é válido. Começa a busca.','if (li == NULL)',mem(4,A)),
  ...[0,1,2].map(i=>F('Comparar índice '+i,'ID '+cars[A[i]].id+' == 103? '+(i===2?'Sim!':'Não. Avance i.'),'li->dados[i].id_veiculo == id_veiculo',mem(4,A,{i,to:i,extra:cars[A[i]].id+' == 103 → '+(i===2?'verdadeiro':'falso')}))),
  F('Encontrado','Retorna o índice 2 (não o ID). O vetor permanece igual.','return i;',mem(4,A,{i:2,to:2,ret:'2'})),
  F('Novo exemplo: ID inexistente','Agora procuramos o ID 999. O laço verifica cada posição válida e não encontra a chave.','for (int i = 0;',mem(4,A,{extra:'id_veiculo = 999'})),
  ...[0,1,2,3].map(i=>F('Comparar índice '+i,'ID '+cars[A[i]].id+' é diferente de 999.','li->dados[i].id_veiculo == id_veiculo',mem(4,A,{i,to:i,extra:cars[A[i]].id+' != 999'}))),
  F('Não encontrado','i = qtd. O laço encerra e retorna -1. Nunca use -1 como índice.','return -1;',mem(4,A,{i:4,ret:'-1'}))
 ],'Busca linear: O(n) no pior caso e O(1) quando a chave é o primeiro registro.'),
 L('imprime','Operações','imprime_lista()','Percorrer e mostrar os registros',c,'void imprime_lista','memory',[
  F('Verificar a lista','Se li é NULL ou está vazia, imprime uma mensagem e retorna.','if (li == NULL || lista_vazia(li))',mem(4,A,{output:[]})),
  ...[0,1,2,3].map(i=>F('Imprimir índice '+i,'imprime_veiculo recebe uma cópia da struct e o índice. Mostra os cinco campos.','imprime_veiculo(li->dados[i], i);',mem(4,A,{i,to:i,output:A.slice(0,i+1).map((x,j)=>'['+j+'] '+cars[x].id+' · '+cars[x].model+' · R$ '+cars[x].daily+' · '+cars[x].status+' · '+cars[x].year)}))),
  F('Finalizar','i = qtd; nenhum índice fora da lista é consultado. Não retorna valor.','for (int i = 0;',mem(4,A,{i:4,output:A.slice(0,4).map((x,j)=>'['+j+'] '+cars[x].id+' · '+cars[x].model+' · R$ '+cars[x].daily+' · '+cars[x].status+' · '+cars[x].year),ret:'void'}))
 ],'Impressão percorre qtd registros, O(n), e não modifica a lista.'),
 L('relatorio','Operações','relatorio_frota_economica()','Filtrar por situação disponível e teto de diária',c,'void relatorio_frota_economica','memory',reportFrames,'A condição usa &&: D e valor_diaria <= teto_diaria. Custo O(n).'),
 L('main','Programa','main() e switch/case','Menu interativo em C, apenas demonstrado no site',m,'int main(void)','menu',[
  F('Criar lista','main inicia chamando cria_lista(); trata eventual falha de alocação.','Lista *li = cria_lista();',{menu:'start',note2:'qtd = 0'}),
  F('Mostrar menu','O laço do/while exibe opções enquanto o usuário não pede para sair.','do {',{menu:'menu'}),
  F('Ler opção','le_int valida a linha e converte a entrada. Neste exemplo, op = 1.','if (!le_int("Opcao: ", &op))',{menu:'1'}),
  F('Selecionar case','switch compara op com os cases; a opção 1 seleciona a inserção.','switch (op)',{menu:'1'}),
  F('Chamar TAD','O case 1 coleta a struct, lê posição e invoca insere_lista. O break sai somente do switch.','insere_lista(li, pos, v)',{menu:'1'}),
  F('Repetir','op != 0, então o controle retorna ao menu.','} while (op != 0);',{menu:'menu'}),
  F('Encerrar','Na opção 0 ou ao atingir EOF, o programa termina o laço e chama libera_lista.','libera_lista(li);',{menu:'0'}),
  F('Retorno do programa','li = NULL e return EXIT_SUCCESS. O vetor já foi liberado.','return EXIT_SUCCESS;',{menu:'end'})
 ],'O main controla o fluxo; as funções do TAD controlam a lista.'),
 L('buffer','Programa','Leitura e validações','fgets, conversão e entrada de caracteres',m,'static int linha(','menu',[
  F('Ler linha','fgets lê o texto até n-1 caracteres; permite espaços como Fiat Argo.','if (!fgets(buf, n, stdin))',{menu:'buffer',note2:'Fiat Argo\\n'}),
  F('Remover quebra de linha','strchr encontra \\n; o código substitui pelo terminador \\0.','if (fim)',{menu:'buffer',note2:'Fiat Argo\\0'}),
  F('Descartar excesso','Se a linha ultrapassa o limite, getchar consome o restante para evitar resíduos.','while (c !=',{menu:'buffer',note2:'Linha longa → descartar'}),
  F('Converter inteiro','strtol valida conversão, overflow e caracteres restantes.','long valor = strtol',{menu:'buffer',note2:'101 → int',codeSignature:'static int le_int('}),
  F('Converter real','strtof valida a diária; valores negativos, infinitos ou inválidos são rejeitados.','float valor = strtof',{menu:'buffer',note2:'150.00 → float',codeSignature:'static int le_float('}),
  F('Ler situação','le_status ignora espaços, converte para maiúscula e aceita somente D, L ou M.','if (s !=',{menu:'buffer',note2:'d → D',codeSignature:'static int le_status('}),
  F('Montar a struct','le_veiculo lê cada atributo e limita o tamanho do modelo, sem usar scanf para strings.','return le_int("ID:',{menu:'buffer',note2:'Veiculo preenchido',codeSignature:'static int le_veiculo('})
 ],'As funções de leitura preservam o buffer e rejeitam entradas fora das regras.'),
 L('status','Programa','Alteração de situação','Exemplo complementar: D, L ou M',m,'int main(void)','memory',[
  F('Localizar o ID','A opção 6 chama busca_por_veiculo e verifica se retornou um índice válido.','(pos = busca_por_veiculo(li, id)) != -1',mem(4,A,{pos:0,to:0,extra:'ID 101 → índice 0'})),
  F('Validar nova situação','le_status aceita D, L ou M. Aqui escolhemos L.','le_status(&v.situacao)',mem(4,A,{pos:0,to:0,extra:"v.situacao = 'L'"})),
  F('Atribuir campo','Somente situacao do registro 101 é alterada; qtd continua 4.','li->dados[pos].situacao = v.situacao;',mem(4,A,{pos:0,to:0,extra:"D → L",override:{A:{status:'L'}}}))
 ],'D = disponível; L = locado; M = manutenção.'),
 L('review','Encerramento','Defesa do projeto','Revisão, principais perguntas e código completo',h,'FULL','review',[
  F('Integrante 1','Arquitetura modular, header guards, MAX e os cinco atributos.','',{review:0}),
  F('Integrante 2','Ponteiros, malloc/free, consultas e inserção. Explique por que o shift começa no fim.','',{review:1}),
  F('Integrante 3','Remoção e busca. Mostre a diferença entre índice físico e quantidade lógica.','',{review:2}),
  F('Integrante 4','Relatório econômico, menu e validações. Explique && e o limite inclusivo.','',{review:3}),
  F('Conclusão','O TAD guarda structs em vetor contíguo de capacidade fixa. A apresentação é ilustrativa; os arquivos C são o projeto acadêmico.','',{review:4})
 ],'Defendam os algoritmos com o código aberto e os exemplos animados.')
];
export const fields=structSteps;

// A tela final fica depois das aulas e da revisão da apresentação.
export const encerramento = L(
 'closing', 'Encerramento', 'Agradecimentos', 'Finalização da apresentação do projeto',
 '', '', 'closing',
 [
  F('Conclusão da apresentação', 'Finalização do projeto FrotaFácil.', '', {
   closingTitle: 'Encerramento',
   closingSubtitle: 'Apresentação concluída com sucesso',
   closingQuote: 'A programação não é apenas fazer o computador funcionar; é organizar ideias para resolver problemas.',
   closingText: 'Esperamos ter demonstrado, de forma clara e objetiva, a aplicação da lista sequencial estática no projeto FrotaFácil.',
   closingFooter: 'Grupo 5 · Estrutura de Dados I · IFPI Campus Campo Maior',
  }),
 ],
 'Encerramento visual da apresentação, sem exibição de código ou roteiro de defesa.'
);
