// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GatewayNetworkAccessOperation extends $dara.Model {
  /**
   * @remarks
   * The currently effective mode, distinguished from the target mode being implemented.
   * 
   * @example
   * Internet
   */
  effectiveNetworkAccessType?: string;
  /**
   * @remarks
   * The private network security group ID fixed for this operation. The original value must be used for recovery operations.
   * 
   * @example
   * sg-bp1abc1234567890****
   */
  endpointSecurityGroupId?: string;
  /**
   * @remarks
   * The error code of the most recent operation.
   * 
   * @example
   * NetworkAccessNotConverged
   */
  lastErrorCode?: string;
  /**
   * @remarks
   * The error details of the most recent operation.
   * 
   * @example
   * The network endpoint switchover is not complete. Check the dependencies and retry the original operation
   */
  lastErrorMessage?: string;
  /**
   * @remarks
   * The most recent observation time in RFC3339 format.
   * 
   * @example
   * 2026-12-17T07:15:30.123Z
   */
  observedAt?: string;
  /**
   * @remarks
   * The ID of the network change operation. Explicit retries must include the original ID.
   * 
   * @example
   * b6324124-9abd-4166-845a-332e7730a141
   */
  operationId?: string;
  /**
   * @remarks
   * Indicates whether uncleared endpoint resources remain, which may continue to incur charges.
   */
  resourceMayBeCharged?: boolean;
  /**
   * @remarks
   * Specifies whether a retry with the original operation ID and parameters is allowed after a failure.
   */
  retryable?: boolean;
  /**
   * @remarks
   * The effective mode at the start of the operation: Internet, Intranet, or InternetAndIntranet.
   * 
   * @example
   * Internet
   */
  sourceNetworkAccessType?: string;
  /**
   * @remarks
   * The most recently persisted execution stage.
   * 
   * @example
   * Pending
   */
  stage?: string;
  /**
   * @remarks
   * The operation status: Processing, Failed, or Succeeded. Only Succeeded indicates that the change is complete.
   * 
   * @example
   * Failed
   */
  status?: string;
  /**
   * @remarks
   * The target mode for this operation: Internet, Intranet, or InternetAndIntranet.
   * 
   * @example
   * InternetAndIntranet
   */
  targetNetworkAccessType?: string;
  static names(): { [key: string]: string } {
    return {
      effectiveNetworkAccessType: 'effectiveNetworkAccessType',
      endpointSecurityGroupId: 'endpointSecurityGroupId',
      lastErrorCode: 'lastErrorCode',
      lastErrorMessage: 'lastErrorMessage',
      observedAt: 'observedAt',
      operationId: 'operationId',
      resourceMayBeCharged: 'resourceMayBeCharged',
      retryable: 'retryable',
      sourceNetworkAccessType: 'sourceNetworkAccessType',
      stage: 'stage',
      status: 'status',
      targetNetworkAccessType: 'targetNetworkAccessType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effectiveNetworkAccessType: 'string',
      endpointSecurityGroupId: 'string',
      lastErrorCode: 'string',
      lastErrorMessage: 'string',
      observedAt: 'string',
      operationId: 'string',
      resourceMayBeCharged: 'boolean',
      retryable: 'boolean',
      sourceNetworkAccessType: 'string',
      stage: 'string',
      status: 'string',
      targetNetworkAccessType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

