module.exports=[50176,a=>{"use strict";a.s(["NotificationsList",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call NotificationsList() from the server but NotificationsList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/notifications/notifications-list.tsx <module evaluation>","NotificationsList")},93213,a=>{"use strict";a.s(["NotificationsList",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call NotificationsList() from the server but NotificationsList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/notifications/notifications-list.tsx","NotificationsList")},6336,a=>{"use strict";a.i(50176);var b=a.i(93213);a.n(b)},27783,a=>{"use strict";var b=a.i(7997),c=a.i(98310),d=a.i(6336);async function e(){let a=await (0,c.createClient)(),{data:{user:e}}=await a.auth.getUser();if(!e)return null;let{data:f}=await a.from("notifications").select(`
      id,
      type,
      content,
      link,
      is_read,
      created_at,
      actor:actor_id (
        id,
        full_name,
        avatar_url
      )
    `).eq("user_id",e.id).order("created_at",{ascending:!1}).limit(50);return(0,b.jsxs)("div",{className:"mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8",children:[(0,b.jsxs)("div",{className:"mb-6",children:[(0,b.jsx)("span",{className:"eyebrow",children:"Your activity"}),(0,b.jsx)("h1",{className:"mt-3 font-serif text-3xl font-semibold",children:"Last Call"}),(0,b.jsx)("p",{className:"mt-1 text-muted-foreground",children:"The latest cheers, conversations, and invitations to your table."})]}),(0,b.jsx)(d.NotificationsList,{initialNotifications:f||[],currentUserId:e.id})]})}a.s(["default",0,e])},68878,a=>{a.n(a.i(27783))}];

//# sourceMappingURL=_0l4v_cc._.js.map