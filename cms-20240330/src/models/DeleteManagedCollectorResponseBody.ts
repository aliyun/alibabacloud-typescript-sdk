// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteManagedCollectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The instance identity of the managed Collector. This value is returned by the create operation. Use the same instance identity for query, update, and delete operations.
   * 
   * @example
   * mc-0123456789abcdef0123456789abcdef
   */
  collectorId?: string;
  /**
   * @remarks
   * The unique ID of the request, used to locate server-side requests and troubleshoot issues.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * The instance revision number, which indicates the instance change revision accepted by the control plane. When updating the instance, pass the current value obtained from the query to expectedVersion.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * Instance status of the instance. Valid values:
   * - Creating: The instance is being created.
   * - Running: The instance is running.
   * - Updating: The instance is being updated.
   * - Failed: The instance failed.
   * - Deleting: The instance is being deleted.
   * - Deleted: The instance is deleted.
   * Instance status returned after an operation is accepted does not indicate that the asynchronous deployment or cleanup is complete.
   * 
   * @example
   * Deleting
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      collectorId: 'collectorId',
      requestId: 'requestId',
      revision: 'revision',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectorId: 'string',
      requestId: 'string',
      revision: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

