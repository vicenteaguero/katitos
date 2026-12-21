import { expect, test } from '@playwright/test';
import { signedInClient, SUPABASE_URL, USER_B } from '../integration/helpers';
import { dismissChangelog } from './helpers';

test('a gift made private closes on the other phone and stays closed when shared again', async ({
  page,
}) => {
  expect(SUPABASE_URL).toBe('http://127.0.0.1:54321');
  const author = await signedInClient(USER_B);
  const {
    data: { user },
  } = await author.auth.getUser();
  const owner = user!.id;
  await page.goto('/wishlists');
  await dismissChangelog(page);
  await expect(page.locator('a[href^="/wishlists/"]').first()).toBeVisible();
  const lists = await author
    .from('wishlists')
    .select('id')
    .eq('owner_user_id', owner)
    .limit(1)
    .single()
    .throwOnError();
  const listId = lists.data!.id;
  const title = 'Подснежники ' + Date.now();
  const gift = await author
    .from('wishlist_items')
    .insert({
      list_id: listId,
      title,
      visible: true,
      description: 'Only when we share it.',
    })
    .select('id')
    .single()
    .throwOnError();
  const id = gift.data!.id;
  const share = async (visible: boolean) => {
    await author
      .from('wishlist_items')
      .update({ visible })
      .eq('id', id)
      .select('id')
      .single()
      .throwOnError();
  };
  try {
    await page.locator('a[href="/wishlists/' + listId + '"]').click();
    const row = page.getByText(title, { exact: true });
    await row.click();
    await expect(row).toHaveCount(2);
    await share(false);
    await expect(row).toHaveCount(0, { timeout: 4500 });
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await share(true);
    await expect(row).toHaveCount(1, { timeout: 4500 });
    await expect(page.getByRole('dialog')).toHaveCount(0);
  } finally {
    await author.from('wishlist_items').delete().eq('id', id).throwOnError();
  }
});
