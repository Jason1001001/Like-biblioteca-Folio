import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { calcularLiquidacion8020 } from "@/lib/demoData";

describe("App routing", () => {
  it.each([
    "/",
    "/academico",
    "/categorias",
    "/comunidad",
    "/comics",
    "/especiales",
    "/carrito",
    "/libro/papelucho",
  ])(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      const router = createRouter({
        routeTree,
        context: { queryClient: new QueryClient() },
      });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  );
});

describe("Liquidación 80/20", () => {
  it("calculates exact integer CLP split", () => {
    expect(calcularLiquidacion8020(12000)).toEqual({
      precioClp: 12000,
      montoAutor: 9600,
      comisionPlataforma: 2400,
    });
  });

  it("guards negative values to zero", () => {
    expect(calcularLiquidacion8020(-5000)).toEqual({
      precioClp: 0,
      montoAutor: 0,
      comisionPlataforma: 0,
    });
  });
});
