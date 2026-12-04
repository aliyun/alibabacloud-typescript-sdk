// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataIngestionsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of data ingestion policy IDs.
   */
  dataIngestionIdsShrink?: string;
  /**
   * @remarks
   * The data accessed state. Valid values:
   * - enabled: Enabled.
   * - disabled: Disabled.
   * 
   * @example
   * enabled
   */
  dataIngestionStatus?: string;
  /**
   * @remarks
   * The list of data ingestion template IDs.
   */
  dataIngestionTemplateIdsShrink?: string;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * Note: This parameter is actually required. If it is not provided, the API returns a 400 error: "The specified Lang can not be empty.".
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The list of normalization schema IDs.
   */
  normalizationSchemaIdsShrink?: string;
  /**
   * @remarks
   * The product ID.
   * 
   * @example
   * alibaba_cloud_sas
   */
  productId?: string;
  /**
   * @remarks
   * The region where the data management center for threat analysis is located. You must select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: The assets are located in the Chinese mainland.
   * - ap-southeast-1: The assets are located outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 173326*******
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataIngestionIdsShrink: 'DataIngestionIds',
      dataIngestionStatus: 'DataIngestionStatus',
      dataIngestionTemplateIdsShrink: 'DataIngestionTemplateIds',
      lang: 'Lang',
      normalizationSchemaIdsShrink: 'NormalizationSchemaIds',
      productId: 'ProductId',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataIngestionIdsShrink: 'string',
      dataIngestionStatus: 'string',
      dataIngestionTemplateIdsShrink: 'string',
      lang: 'string',
      normalizationSchemaIdsShrink: 'string',
      productId: 'string',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

