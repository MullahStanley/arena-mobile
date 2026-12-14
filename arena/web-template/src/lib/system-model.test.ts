import { describe, expect, it } from "vitest";
import { SYSTEM_MODEL } from "./system-model";

describe("ARENA shared backup rules", () => {
  it("requires a lithium battery, hybrid inverter and router in every participating home", () => {
    expect(SYSTEM_MODEL.homeEquipment).toEqual(["lithium-battery", "hybrid-inverter", "energy-router"]);
  });
  it("prioritises local backup, shared HVDC, then KPLC standby bypass", () => {
    expect(SYSTEM_MODEL.failover).toEqual(["local-battery-solar", "shared-hvdc", "kplc-standby-bypass"]);
  });
  it("limits dedicated backup to critical loads", () => {
    expect(SYSTEM_MODEL.criticalLoads).toEqual(["lighting", "wifi", "fridge", "tv", "security", "home-office"]);
  });
  it("leaves instant showers and ovens on KPLC", () => {
    expect(SYSTEM_MODEL.kplcLoads).toEqual(["instant-shower", "oven"]);
  });
  it("keeps each existing KPLC meter", () => {
    expect(SYSTEM_MODEL.kplcMeterRetained).toBe(true);
  });
  it("does not back-feed to KPLC", () => {
    expect(SYSTEM_MODEL.kplcBackFeed).toBe(false);
  });
  it("places solar on viable rooftops and carports, not necessarily every home", () => {
    expect(SYSTEM_MODEL.solarLocations).toEqual(["viable-rooftop", "carport"]);
    expect(SYSTEM_MODEL.solarRequiredAtEveryHome).toBe(false);
  });
  it("uses a fixed monthly system lease fee", () => {
    expect(SYSTEM_MODEL.leaseFeeBasis).toBe("fixed-monthly-system-lease");
  });
  it("offers lease credits for solar hosting and Vacation Mode", () => {
    expect(SYSTEM_MODEL.creditEligibility).toEqual(["solar-host", "vacation-mode"]);
  });
  it("makes DC EV charging an optional resident-only amenity with RFID lease-account access", () => {
    expect(SYSTEM_MODEL.evCharging).toEqual({ optional: true, residentsOnly: true, type: "DC", access: "RFID", account: "monthly-lease" });
  });
});