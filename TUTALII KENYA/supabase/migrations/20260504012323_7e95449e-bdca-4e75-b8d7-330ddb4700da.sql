
CREATE OR REPLACE FUNCTION public.get_email_by_phone(_phone text)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT u.email::text
  FROM public.profiles p
  JOIN auth.users u ON u.id = p.user_id
  WHERE p.phone = _phone
  LIMIT 1
$$;

REVOKE ALL ON FUNCTION public.get_email_by_phone(text) FROM public;
GRANT EXECUTE ON FUNCTION public.get_email_by_phone(text) TO anon, authenticated;
