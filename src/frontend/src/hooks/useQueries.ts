import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product, ProductId } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];

      // Fetch all 4 products by ID
      const productIds: ProductId[] = [1n, 2n, 3n, 4n];
      const products = await Promise.all(
        productIds.map((id) => actor.getProductById(id)),
      );

      return products.filter((p): p is Product => p !== null);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useGetProductById(id: ProductId | undefined) {
  const { actor, isFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getProductById(id);
    },
    enabled: !!actor && !isFetching && !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetStock(productId: ProductId | undefined) {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ["stock", productId?.toString()],
    queryFn: async () => {
      if (!actor || !productId) return 0n;
      return actor.getStock(productId);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      product,
      stock,
    }: { product: Product; stock: bigint }) => {
      if (!actor) throw new Error("Actor not initialized");
      await actor.addProduct(product, stock);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useDecreaseStock() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
    }: { productId: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.decreaseStock(productId, quantity);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["stock", variables.productId.toString()],
      });
    },
  });
}
