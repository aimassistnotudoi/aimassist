-- ==========================================
-- User
-- ==========================================
--　名前からユーザー登録し新しいidを返す
CREATE OR REPLACE FUNCTION public.create_user(target_user_name text)
 RETURNS uuid
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
    insert into public.users (user_name)
    values (target_user_name)
    returning user_id;
$function$
;

-- 名前から登録されているidを返す
CREATE OR REPLACE FUNCTION public.get_user_id(target_user_name text)
 RETURNS uuid
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
    select user_id
    from public.users
    where user_name = target_user_name;
$function$
;

-- idから登録されている名前を返す
CREATE OR REPLACE FUNCTION public.get_user_name(target_user_id uuid)
 RETURNS text
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
    select user_name
    from public.users
    where user_id = target_user_id;
$function$
;

-- ==========================================
-- Deck
-- ==========================================
-- idからデッキ名とデッキ内容を登録する
CREATE OR REPLACE FUNCTION public.create_deck(target_user_id uuid, target_name text, target_cards jsonb)
 RETURNS bigint
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
    insert into public.decks (
        user_id,
        name,
        cards
    )
    values (
        target_user_id,
        target_name,
        target_cards
    )
    returning id;
$function$
;

-- idからそのidで登録された全てのデッキidとデッキ名とデッキ内容を全て返す
CREATE OR REPLACE FUNCTION public.get_decks(target_user_id uuid)
 RETURNS TABLE(id bigint, name text, cards jsonb)
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
    select
        id,
        name,
        cards
    from public.decks
    where user_id = target_user_id;
$function$
;

-- idとデッキidから、該当するデッキの名前と内容を更新する
CREATE OR REPLACE FUNCTION public.update_deck(target_user_id uuid, target_id bigint, target_name text, target_cards jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
    update public.decks
    set
        name = target_name,
        cards = target_cards
    where id = target_id
      and user_id = target_user_id;

    return found;
end;
$function$
;