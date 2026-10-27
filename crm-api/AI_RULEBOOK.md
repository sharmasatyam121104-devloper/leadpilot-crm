# AI_RULEBOOK - crm-api style

## Observed patterns
- Entry: src/index.ts sets middlewares (cors with origins/credentials, morgan dev, express.json/urlencoded, cookieParser), mounts routes /workspaces, /user, /auth, health /
- DB: src/config/db.config.ts uses pg.Pool with connectionString, pool.on('error'), connectDB connects/releases

## Module pattern
- interface: types/interfaces exported
- service: imports pool, does queries/transactions, throws Error on failures
- controller: imports service + interfaces, validates, calls, sends JSON
- routes: Router(), endpoints, default export

## Workspaces
- create: INSERT workspaces (name) VALUES () RETURNING *
- getMyWorkSpace: first SELECT * FROM uers WHERE id= (note table name as written), get workspace_id, SELECT from workspaces
- update: get workspace_id from users, UPDATE workspaces SET name= WHERE id= RETURNING *

## Users
- createUserService uses transaction: SELECT workspace FOR UPDATE, determine role (first user becomes Admin if admin_assign false), hash password bcrypt(10), INSERT user, if first set workspace.admin_assign TRUE, COMMIT/ROLLBACK
- getAll/getSingle filter by workspace_id, exclude self in list
- updateUserDataService builds dynamic SET by pushing non-null fullname/mobile into value array and does UPDATE users SET  ... (pattern as-is)
- ChangeUserStatusService updates status

## Auth
- login: find user by email, check status Active, bcrypt.compare, generate access token, create refresh_token randomUUID, hash sha256, update user, set cookies ATLP/RTLP

## Utils style
- genrateAccessToken reads JWT_SECRET, uses expiresIn from JWT_EXPIRE_TIME or '7d', SignOptions
- setcookies sets httpOnly, secure based on NODE_ENV, sameSite none/lax, maxAge 2h/7d

## Rules to follow exactly
- Use parameterized queries
- Follow try/catch in controllers
- Throw errors from services
- Use transactions when multiple related writes
- Keep existing message/style
- Don't change structure


## Body & Cookie Validation - SIMPLE RULE

### Body Validation (Controller me, Service call se pehle)
- User body me sirf allowed fields bhej paye, extra field aaye to 400 bhejo
- Simple code, koi library nahi:

  const allowedFields = ["fullname", "email", "password", "mobile"];
  const bodyKeys = Object.keys(req.body);
  const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
  
  if (extraFields.length > 0) {
    return res.status(400).json({ message: `Extra fields not allowed: ${extraFields.join(", ")}` });
  }

- Har module me apna allowedFields array banao (user ke liye alag, workspace ke liye alag)
- Missing required field check: if (!fullname || !email) return 400

### Cookie Validation
- Sirf `access_token` aur `refresh_token` allowed hai
- Cookie read karte time extra cookie ignore karo, error mat throw karo
- Simple check:

  const allowedCookies = ["access_token", "refresh_token"];
  // setcookies function sirf yahi 2 set karega, baaki kuch set mat karo

### Code Simplicity Rule
- Code hamesha simple rakho, 20-30 line se bada function mat banao
- Class, Decorator, ORM mat use karo - sirf simple async function
- Variable name simple: userId, workspaceId, email
- Har function kaam ek hi ho: Controller=req/res, Service=DB query