export interface Internal {
  /**
   * @native
   */
  BInGpuFallbackMode(): Promise<boolean>;

  /**
   * @native
   */
  ExecutePromise(): unknown;

  /** @native */
  GetBrowserProcessDetails(): unknown;

  /**
   * @native
   */
  GetDisplayScaleFactors(): Promise<DisplayScaleFactors>;

  /** @native */
  IsDebuggingEnabled(): unknown;

  /**
   * @native
   */
  RequestDisableGpu(): unknown;

  /**
   * @native
   */
  SetDevMode(value: boolean): void;

  /**
   * @native
   */
  SetForceDeviceScaleFactor(value: number): void;

  /** @native */
  SetRightToLeftMode(): unknown;
}

export interface DisplayScaleFactors {
  flDeviceScale: number;

  flForceDeviceScale: number;
}
