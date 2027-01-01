'use client';
import { type InvitationDTO, formatDateTime, formatDay, guestPath, invitationService, isPublished } from '@/app/invitation/API';
import { Alert, Badge, Button, Card, Group, SimpleGrid, Skeleton, Stack, Text, Title } from '@mantine/core';
import { cascade, lift, move, onceInView } from '@/app/_lib/motion';
import { MotionRoot } from '@/app/_components/Motion';
import { routes, getErrorMessage, useCallAPI } from '@/app/_components/shared';
import { productByKey, retentionNote } from '@/app/_lib/products';
import { IconArrowRight, IconPlus } from '@tabler/icons-react';
import { type ReactNode, useEffect } from 'react';
import { m } from 'motion/react';
import styles from './page.module.css';
import Link from 'next/link';
const fetchList = (signal: AbortSignal): Promise<InvitationDTO[]> => invitationService.list(signal).then((r) => r.data);
function useInvitationList() {
  const call = useCallAPI(fetchList);
  const { run } = call;
  useEffect(() => {
    void run();
  }, [run]);
  return {
    invitations: call.data ?? [],
    error: call.error,
    loading: call.loading || (call.data === null && call.error === null),
    reload: () => run(),
  };
}
const tile = { ...lift, raised: { y: -5, transition: move.glide } };
const plus = { shown: { rotate: 0 }, raised: { rotate: 90, transition: move.glide } };
const eagerTiles = 6;
function Tile({ index, children }: { index: number; children: ReactNode }) {
  const trigger = index < eagerTiles ? {} : { initial: 'hidden', whileInView: 'shown', viewport: onceInView };
  return <m.div variants={tile} whileHover="raised" {...trigger}>{children}</m.div>;
}
function Invitations() {
  const { invitations, error, loading, reload } = useInvitationList();
  return (
    <div className={styles.page}>
      <Group justify="space-between" mb="xs">
        <Title order={2}>Thiệp Của Tôi</Title>
        <Button component={Link} href={routes.create} rightSection={<IconArrowRight size={16} />}>
          Tạo Thiệp Mới
        </Button>
      </Group>
      <Text fz="sm" c="dimmed" mb="lg" maw={600}>
        {retentionNote}
      </Text>
      {error ? (
        <Alert color="red" title="Không Tải Được Danh Sách Thiệp">
          <Text fz="sm">{getErrorMessage(error)}</Text>
          <Button mt="sm" size="sm" variant="light" onClick={() => void reload()}>
            Thử Lại
          </Button>
        </Alert>
      ) : loading ? (
        <SimpleGrid className={styles.cards} spacing="lg">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} h={140} radius="md" />
          ))}
        </SimpleGrid>
      ) : invitations.length === 0 ? (
        <Stack align="center" gap="sm" py="xl">
          <Text c="dimmed">Bạn Chưa Có Thiệp Nào</Text>
          <Button component={Link} href={routes.create} rightSection={<IconArrowRight size={16} />}>
            Bắt Đầu Tạo Thiệp
          </Button>
        </Stack>
      ) : (
        <SimpleGrid renderRoot={(props) => <m.div {...props} variants={cascade} initial="hidden" animate="shown" />} className={styles.cards} spacing="lg">
          <Tile index={0}>
            <Card
              component={Link}
              href={routes.create}
              withBorder
              radius="md"
              padding="lg"
              style={{ borderStyle: 'dashed', minHeight: 180, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Stack align="center" gap={6}>
                <m.span variants={plus} style={{ display: 'flex' }}>
                  <IconPlus size={28} color="var(--mantine-color-pink-6)" />
                </m.span>
                <Text fw={600} c="pink.7">
                  Tạo Thiệp Mới
                </Text>
                <Text fz="sm" c="dimmed">
                  Bắt Đầu Tạo Thiệp
                </Text>
              </Stack>
            </Card>
          </Tile>
          {invitations.map((inv, i) => (
            <Tile key={inv.ID} index={i + 1}>
              <Card h="100%" withBorder radius="md" padding="lg">
                <Stack gap="sm" h="100%">
                  <Group justify="space-between" wrap="nowrap" align="flex-start">
                    <Text fw={600} lineClamp={2}>
                      {inv.title || 'Thiệp Chưa Đặt Tên'}
                    </Text>
                    <Badge color={isPublished(inv) ? 'green' : 'gray'} variant="light">
                      {isPublished(inv) ? 'Đã Đăng' : 'Chưa Đăng'}
                    </Badge>
                  </Group>
                  <Badge variant="light" color="pink" w="fit-content">
                    {productByKey[inv.product].name}
                  </Badge>
                  <Text fz="sm" c="dimmed" truncate>
                    {inv.slug}
                  </Text>
                  <Text fz="xs" c="dimmed">
                    Cập Nhật {formatDateTime(inv.updatedAt)}
                  </Text>
                  {inv.expiresAt && (
                    <Text fz="xs" c="orange.8">
                      Hiệu Lực Đến {formatDay(inv.expiresAt)}, Sau Đó Tự Động Bị Xóa
                    </Text>
                  )}
                  {inv.isPermanent && (
                    <Text fz="xs" c="green.8">
                      Được Giữ Vĩnh Viễn
                    </Text>
                  )}
                  <Group grow mt="auto" gap="sm">
                    <Button
                      component={Link}
                      href={`${routes.invitations}/${inv.ID}`}
                      variant="outline"
                      color="dark"
                    >
                      Chỉnh Sửa
                    </Button>
                    <Button
                      component={Link}
                      href={isPublished(inv) ? guestPath(inv.slug) : `${routes.invitations}/${inv.ID}?publish`}
                      target={isPublished(inv) ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      {isPublished(inv) ? 'Xem Thiệp' : inv.unlockedAt ? 'Đăng Lại' : 'Đăng Thiệp'}
                    </Button>
                  </Group>
                </Stack>
              </Card>
            </Tile>
          ))}
        </SimpleGrid>
      )}
    </div>
  );
}
export default function InvitationsPage() {
  return (
    <MotionRoot>
      <Invitations />
    </MotionRoot>
  );
}