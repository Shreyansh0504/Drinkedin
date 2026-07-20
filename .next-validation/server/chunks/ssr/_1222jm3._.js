module.exports=[33190,a=>{"use strict";a.s(["PostComposer",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call PostComposer() from the server but PostComposer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/feed/post-composer.tsx <module evaluation>","PostComposer")},40060,a=>{"use strict";a.s(["PostComposer",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call PostComposer() from the server but PostComposer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/feed/post-composer.tsx","PostComposer")},53349,a=>{"use strict";a.i(33190);var b=a.i(40060);a.n(b)},9965,a=>{"use strict";a.s(["FeedList",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call FeedList() from the server but FeedList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/feed/feed-list.tsx <module evaluation>","FeedList")},84915,a=>{"use strict";a.s(["FeedList",()=>b]);let b=(0,a.i(11857).registerClientReference)(function(){throw Error("Attempted to call FeedList() from the server but FeedList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"[project]/components/feed/feed-list.tsx","FeedList")},32069,a=>{"use strict";a.i(9965);var b=a.i(84915);a.n(b)},10309,a=>{"use strict";var b=a.i(7997),c=a.i(98310),d=a.i(53349),e=a.i(32069);async function f(){let a=await (0,c.createClient)(),{data:{user:f}}=await a.auth.getUser(),{data:g}=await a.from("posts").select(`
      *,
      profiles:user_id (
        id,
        full_name,
        avatar_url,
        headline
      ),
      likes (
        id,
        user_id
      ),
      comments (
        id
      )
    `).order("created_at",{ascending:!1}).limit(20),{data:h}=await a.from("profiles").select("full_name, avatar_url").eq("id",f?.id).single();return(0,b.jsxs)("div",{className:"mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8",children:[(0,b.jsxs)("div",{className:"mb-6",children:[(0,b.jsx)("span",{className:"eyebrow",children:"The social lounge"}),(0,b.jsx)("h1",{className:"mt-3 font-serif text-3xl font-semibold",children:"The Pour"}),(0,b.jsx)("p",{className:"mt-1 text-sm text-muted-foreground",children:"Ideas, moments, and conversations from your circle."})]}),(0,b.jsx)(d.PostComposer,{userId:f?.id||"",userAvatar:h?.avatar_url,userName:h?.full_name||""}),(0,b.jsx)(e.FeedList,{initialPosts:g||[],currentUserId:f?.id||""})]})}a.s(["default",0,f])},74081,a=>{a.n(a.i(10309))}];

//# sourceMappingURL=_1222jm3._.js.map