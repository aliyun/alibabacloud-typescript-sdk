// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateManagedCollectorResponseBodyValidation extends $dara.Model {
  /**
   * @remarks
   * Specifies whether this change involves listener adjustments for the private network receiver protocols. Valid values:
   * - true: Adjustment is required.
   * - false: Adjustment is not required.
   * 
   * @example
   * false
   */
  listenersChange?: boolean;
  /**
   * @remarks
   * Specifies whether this change involves workload replacement. Valid values:
   * - true: Replacement is required.
   * - false: Replacement is not required.
   * 
   * @example
   * true
   */
  podReplacement?: boolean;
  /**
   * @remarks
   * Specifies whether the control plane dry run is passed. A value of true indicates that the dry run is passed. The dry run does not start the Collector or replace the configuration compatibility verification after the target open-source version runs.
   * 
   * @example
   * true
   */
  valid?: boolean;
  static names(): { [key: string]: string } {
    return {
      listenersChange: 'listenersChange',
      podReplacement: 'podReplacement',
      valid: 'valid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      listenersChange: 'boolean',
      podReplacement: 'boolean',
      valid: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateManagedCollectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The identity of the managed Collector instance. This value is returned by the create operation. Use the same instance identity for query, update, and delete operations.
   * 
   * @example
   * mc-0123456789abcdef0123456789abcdef
   */
  collectorId?: string;
  /**
   * @remarks
   * The unique ID of the request, which is used to locate server-side requests and troubleshoot issues.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * The instance revision number, which indicates the instance change revision accepted by the control plane. Pass the current value obtained from a query to expectedVersion when you update the instance.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * Instance status of the instance. Valid values: Creating, Running, Updating, Failed, Deleting, and Deleted. Instance status after an operation is accepted does not indicate that the asynchronous deployment or cleanup is complete.
   * 
   * @example
   * Updating
   */
  status?: string;
  /**
   * @remarks
   * The control plane dry run result. This parameter is returned only for dry run requests and does not start the Collector.
   */
  validation?: UpdateManagedCollectorResponseBodyValidation;
  static names(): { [key: string]: string } {
    return {
      collectorId: 'collectorId',
      requestId: 'requestId',
      revision: 'revision',
      status: 'status',
      validation: 'validation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectorId: 'string',
      requestId: 'string',
      revision: 'number',
      status: 'string',
      validation: UpdateManagedCollectorResponseBodyValidation,
    };
  }

  validate() {
    if(this.validation && typeof (this.validation as any).validate === 'function') {
      (this.validation as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

