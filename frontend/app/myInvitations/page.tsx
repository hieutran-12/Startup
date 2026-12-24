'use client';
import { type InvitationDTO, formatDateTime, formatDay, guestPath, invitationService, isPublished } from '@/app/invitation/API';
import { Alert, Badge, Button, Card, Container, Group, SimpleGrid, Skeleton, Stack, Text, Title } from '@mantine/core';
import { routes, getErrorMessage, useCallAPI } from '@/app/_components/shared';
import { productByKey, retentionNote } from '@/app/_lib/products';
import { IconArrowRight, IconPlus } from '@tabler/icons-react';
import { useEffect } from 'react';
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
export default function InvitationsPage() {
  const { invitations, error, loading, reload } = useInvitationList();
  return (
    <Container size="lg" py="xl">
      <Group justify="space-between" mb="xs">
        <Title order={2}>Thiệp Của Tôi</Title>
        <Button component={Link} href={routes.create} color="pink" rightSection={<IconArrowRight size={16} />}>
          Tạo Thiệp Mới
        </Button>
      </Group>
      <Text fz="sm" c="dimmed" mb="lg">
        {retentionNote}
      </Text>
      {error ? (
        <Alert color="red" title="Không Tải Được Danh Sách Thiệp">
          <Text fz="sm">{getErrorMessage(error)}</Text>
          <Button mt="sm" size="xs" variant="light" onClick={() => void reload()}>
            Thử Lại
          </Button>
        </Alert>
      ) : loading ? (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} h={140} radius="md" />
          ))}
        </SimpleGrid>
      ) : invitations.length === 0 ? (
        <Stack align="center" gap="sm" py="xl">
          <Text c="dimmed">Bạn Chưa Có Thiệp Nào</Text>
          <Button component={Link} href={routes.create} color="pink" rightSection={<IconArrowRight size={16} />}>
            Bắt Đầu Tạo Thiệp
          </Button>
        </Stack>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          <Card
            component={Link}
            href={routes.create}
            withBorder
            radius="md"
            padding="lg"
            style={{ borderStyle: 'dashed', minHeight: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Stack align="center" gap={6}>
              <IconPlus size={28} color="var(--mantine-color-pink-6)" />
              <Text fw={600} c="pink.7">
                Tạo Thiệp Mới
              </Text>
              <Text fz="sm" c="dimmed">
                Bắt Đầu Tạo Thiệp
              </Text>
            </Stack>
          </Card>
          {invitations.map((inv) => (
            <Card key={inv.ID} withBorder radius="md" padding="lg">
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
                <Group grow mt="auto" gap="sm">
                  <Button
                    component={Link}
                    href={`${routes.invitations}/${inv.ID}`}
                    variant="outline"
                    color="dark"
                    radius="md"
                  >
                    Chỉnh Sửa
                  </Button>
                  <Button
                    component={Link}
                    href={isPublished(inv) ? guestPath(inv.slug) : `${routes.invitationPreview}/${inv.ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="pink"
                    radius="md"
                  >
                    {isPublished(inv) ? 'Xem Thiệp' : 'Xem Trước'}
                  </Button>
                </Group>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </Container>
  );
}