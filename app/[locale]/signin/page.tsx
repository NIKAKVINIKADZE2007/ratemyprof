import { redirect } from 'next/navigation';
// import { AuthError } from 'next-auth';
// import { auth, signIn } from '@/auth';

const ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: 'Invalid email or password.',
  AccessDenied: "You don't have permission to sign in.",
  Default: 'Something went wrong while signing in. Please try again.',
};

type SignInPageProps = {
  searchParams: Promise<{
    callbackUrl?: string;
    error?: string;
  }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  //   const session = await auth();
  const { callbackUrl, error } = await searchParams;

  // Only allow internal relative redirects
  const redirectTo =
    callbackUrl &&
    callbackUrl.startsWith('/') &&
    !callbackUrl.startsWith('//') &&
    !callbackUrl.startsWith('/\\')
      ? callbackUrl
      : '/dashboard';

  //   if (session?.user) {
  //     redirect(redirectTo);
  //   }

  const errorMessage = error
    ? (ERROR_MESSAGES[error] ?? ERROR_MESSAGES.Default)
    : null;

  return (
    <main className='flex min-h-screen items-center justify-center px-4'>
      <div className='w-full max-w-sm rounded-xl border p-6 shadow-sm'>
        <h1 className='text-xl font-semibold'>Sign in</h1>
        <p className='mt-1 text-sm text-neutral-500'>
          Use your email or Google account to continue.
        </p>

        {errorMessage && (
          <p
            role='alert'
            className='mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'
          >
            {errorMessage}
          </p>
        )}

        {/* Email + password */}
        <form
          className='mt-6 space-y-4'
          //   action={async (formData) => {
          //     'use server';
          //     const email = String(formData.get('email') ?? '').trim();
          //     const password = String(formData.get('password') ?? '');

          //     try {
          //       await signIn('credentials', { email, password, redirectTo });
          //     } catch (err) {
          //       if (err instanceof AuthError) {
          //         const code =
          //           err.type === 'CredentialsSignin'
          //             ? 'CredentialsSignin'
          //             : 'Default';
          //         redirect(
          //           `/signin?error=${code}&callbackUrl=${encodeURIComponent(redirectTo)}`,
          //         );
          //       }
          // Re-throw so Next.js can complete the sign-in redirect
          //       throw err;
          //     }
          //   }}
        >
          <div>
            <label htmlFor='email' className='block text-sm font-medium'>
              Email
            </label>
            <input
              id='email'
              name='email'
              type='email'
              required
              autoComplete='email'
              className='mt-1 w-full rounded-md border px-3 py-2 text-sm'
            />
          </div>

          <div>
            <label htmlFor='password' className='block text-sm font-medium'>
              Password
            </label>
            <input
              id='password'
              name='password'
              type='password'
              required
              autoComplete='current-password'
              className='mt-1 w-full rounded-md border px-3 py-2 text-sm'
            />
          </div>

          <button
            type='submit'
            className='w-full rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800'
          >
            Sign in with Email
          </button>
        </form>

        <div className='my-5 flex items-center gap-3 text-xs text-neutral-400'>
          <div className='h-px flex-1 bg-neutral-200' />
          <span>OR</span>
          <div className='h-px flex-1 bg-neutral-200' />
        </div>

        {/* Google OAuth */}
        <form
        //   action={async () => {
        //     'use server';
        //     await signIn('google', { redirectTo });
        //   }}
        >
          <button
            type='submit'
            className='w-full rounded-md border px-4 py-2.5 text-sm font-medium hover:bg-neutral-50'
          >
            Continue with Google
          </button>
        </form>
      </div>
    </main>
  );
}
