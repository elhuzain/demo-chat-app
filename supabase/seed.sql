-- Demo content. Safe to run again: it replaces everything.
truncate public.channel cascade;

insert into public.channel (name, topic, created_at) values
  ('general', 'Company-wide chat. Say hi.', now() - interval '6 days'),
  ('design', 'Work in progress and feedback.', now() - interval '5 days'),
  ('random', 'Anything goes.', now() - interval '4 days'),
  ('announcements', 'News for everyone.', now() - interval '3 days'),
  ('help', 'Ask a question.', now() - interval '2 days'),
  ('music-club', 'What are you listening to?', now() - interval '1 day');

do $seed$
declare
  general uuid := (select id from public.channel where name = 'general');
  checklist uuid;
begin
  insert into public.message (channel_id, user_name, user_icon, content, created_at)
  values (general, 'Omar', 'bolt',
'Quick checklist before we merge the socket layer:
- Emit `typing:start` on keydown, throttled to 2s
- Drop users from the list on `disconnect`, not on blur
- _Don''t_ persist anything server-side', now() - interval '30 minutes')
  returning id into checklist;

  insert into public.message
    (channel_id, parent_id, user_name, user_icon, content, mentions, created_at)
  values
    (general, checklist, 'Sara', 'leaf', 'Is 2s enough? It feels a little slow to me.', '{}', now() - interval '26 minutes'),
    (general, checklist, 'Lina', 'moon', 'Fine as long as the indicator expires on its own.', '{}', now() - interval '24 minutes'),
    (general, checklist, 'Sara', 'leaf', '@Lina good point, agreed.', '{Lina}', now() - interval '22 minutes'),
    (general, null, 'Sara', 'leaf',
'@Ahmed can you check how code blocks render?
```
socket.on("presence", ({ id, status }) => {
  users.set(id, { ...users.get(id), status })
})
```', '{Ahmed}', now() - interval '18 minutes'),
    (general, null, 'Ahmed', 'star', 'Looks fine here. You can test it now: switch _Write_ to **Preview** before you send.', '{}', now() - interval '15 minutes');
end
$seed$;
