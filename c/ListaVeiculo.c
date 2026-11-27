#include "ListaVeiculo.h"
#include <stdio.h>
#include <stdlib.h>

Lista *cria_lista(void) {
    Lista *li = malloc(sizeof *li);
    if (li != NULL)
        li->qtd = 0;
    return li;
}

void libera_lista(Lista *li) {
    free(li);
}

int tamanho_lista(Lista *li) {
    return li == NULL ? -1 : li->qtd;
}

int lista_vazia(Lista *li) {
    return li != NULL && li->qtd == 0;
}

int lista_cheia(Lista *li) {
    return li != NULL && li->qtd == MAX;
}

int busca_por_veiculo(Lista *li, int id_veiculo) {
    if (li == NULL) return -1;
    for (int i = 0; i < li->qtd; i++) {
        if (li->dados[i].id_veiculo == id_veiculo)
            return i;
    }
    return -1;
}

int insere_lista(Lista *li, int pos, Veiculo veic) {
    if (li == NULL || lista_cheia(li)) return 0;
    if (pos == -1) pos = li->qtd; // -1: inserir no final
    if (pos < 0 || pos > li->qtd) return 0;
    if (busca_por_veiculo(li, veic.id_veiculo) != -1) return 0;

    // Copia da direita para a esquerda para preservar os registros.
    for (int i = li->qtd; i > pos; i--)
        li->dados[i] = li->dados[i - 1];

    li->dados[pos] = veic;
    li->qtd++;
    return 1;
}

int remove_lista(Lista *li, int pos) {
    if (li == NULL || lista_vazia(li)) return 0;
    if (pos < 0 || pos >= li->qtd) return 0;

    // Copia o proximo registro para a esquerda, fechando o espaco.
    for (int i = pos; i < li->qtd - 1; i++)
        li->dados[i] = li->dados[i + 1];

    li->qtd--;
    return 1;
}

static void imprime_veiculo(Veiculo veic, int i) {
    printf("[%d] ID: %d | %s | R$ %.2f | %c | %d\n",
           i, veic.id_veiculo, veic.modelo, veic.valor_diaria,
           veic.situacao, veic.ano_fabricacao);
}

void imprime_lista(Lista *li) {
    if (li == NULL || lista_vazia(li)) {
        puts("Nenhum veiculo cadastrado.");
        return;
    }
    for (int i = 0; i < li->qtd; i++)
        imprime_veiculo(li->dados[i], i);
}

void relatorio_frota_economica(Lista *li, float teto_diaria) {
    if (li == NULL) return;
    int encontrados = 0;
    for (int i = 0; i < li->qtd; i++) {
        if (li->dados[i].situacao == 'D' &&
            li->dados[i].valor_diaria <= teto_diaria) {
            imprime_veiculo(li->dados[i], i);
            encontrados++;
        }
    }
    if (encontrados == 0) puts("Nenhum veiculo atende ao filtro.");
}
