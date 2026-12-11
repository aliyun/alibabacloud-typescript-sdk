// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVpconnFromVbrRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to only perform a dry run for this request. Valid values:
   * 
   * - **true**: performs a dry run without transforming the shared Express Connect circuits. The system checks whether required parameters are specified, the request format, and the instance status. If the request fails the dry run, an error is returned. If the request passes the dry run, the request ID is returned.
   * - **false** (default): sends a Normal request. If the request passes the dry run, the shared Express Connect circuits are transformed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The payer for the shared Express Connect circuits. Valid values:
   * 
   * - **PayByPhysicalConnectionOwner**: The owner of the Express Connect circuit associated with the shared Express Connect circuits pays the fees.
   * - **PayByVirtualPhysicalConnectionOwner**: The owner of the shared Express Connect circuits pays the fees.
   * 
   * @example
   * PayByVirtualPhysicalConnectionOwner
   */
  orderMode?: string;
  /**
   * @remarks
   * The region ID of the shared Express Connect circuits.
   * 
   * You can invoke the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * Make sure that the client token is unique across different requests. The token can be up to 64 ASCII characters in length.
   * 
   * @example
   * CBCE910E-D396-4944-8****
   */
  token?: string;
  /**
   * @remarks
   * The instance ID of the cross-account VBR instance.
   * 
   * This parameter is required.
   * 
   * @example
   * vbr-bp136flp1mf8mlq6r****
   */
  vbrId?: string;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      orderMode: 'OrderMode',
      regionId: 'RegionId',
      token: 'Token',
      vbrId: 'VbrId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      orderMode: 'string',
      regionId: 'string',
      token: 'string',
      vbrId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

