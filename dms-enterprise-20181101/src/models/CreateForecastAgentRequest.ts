// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateForecastAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The region where the data lake resides.
   * 
   * @example
   * cn-hangzhou
   */
  dataRegion?: string;
  /**
   * @remarks
   * Specifies whether to enable the DryRun mode. Valid values:
   * 
   * - true: enables the DryRun mode.
   * - false (default): disables the DryRun mode.
   * 
   * The DryRun mode is used to test API calls and verify whether you have the required permissions on the corresponding resources and whether the request parameters are correctly configured. When the DryRun mode is enabled, KMS always returns a failure and the failure reason. The failure reasons include the following:
   * 
   * - DryRunOperationError: The request would succeed if the DryRun parameter is not specified.
   * - ValidationError: The parameters specified in the request are invalid.
   * - AccessDeniedError: You are not authorized to perform this operation on the KMS resource.
   * 
   * @example
   * True
   */
  dryRun?: boolean;
  static names(): { [key: string]: string } {
    return {
      dataRegion: 'DataRegion',
      dryRun: 'DryRun',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataRegion: 'string',
      dryRun: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

