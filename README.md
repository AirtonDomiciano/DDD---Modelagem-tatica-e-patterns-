# Entities
Uma Entidade é algo único que é capaz de ser alterado de forma contínua durante um longo período de tempo. 
Entidade = IDENTIDADE. (Cada uma tem a sua)

Entidade é focado em negócio
ORM é focado em persistencia.

- entity
    - customer.ts (regra de negocio)

-- Aqui armazena os dados...
- infra => fala com o mundo externo (Controllers, resolver...)
    - Entity / Model
        --customer (get, set)