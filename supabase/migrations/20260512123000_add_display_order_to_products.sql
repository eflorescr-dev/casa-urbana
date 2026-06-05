alter table public.products
add column if not exists display_order integer;

create index if not exists products_display_order_idx
on public.products (display_order);

update public.products as p
set display_order = ordered.position
from (
  select id, row_number() over (order by created_at desc) as position
  from public.products
) as ordered
where p.id = ordered.id
  and p.display_order is null;
