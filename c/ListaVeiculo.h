#ifndef LISTA_VEICULO_H
#define LISTA_VEICULO_H

#define MAX 100

typedef struct {
    int id_veiculo;
    char modelo[40];
    float valor_diaria;
    char situacao;
    int ano_fabricacao;
} Veiculo;

struct lista {
    int qtd;
    Veiculo dados[MAX];
};

typedef struct lista Lista;

Lista *cria_lista(void);
void libera_lista(Lista *li);
int tamanho_lista(Lista *li);
int lista_vazia(Lista *li);
int lista_cheia(Lista *li);
int insere_lista(Lista *li, int pos, Veiculo veic);
int remove_lista(Lista *li, int pos);
int busca_por_veiculo(Lista *li, int id_veiculo);
void imprime_lista(Lista *li);
void relatorio_frota_economica(Lista *li, float teto_diaria);

#endif
