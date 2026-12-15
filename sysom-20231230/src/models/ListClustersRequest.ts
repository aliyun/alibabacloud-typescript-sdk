// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListClustersRequest extends $dara.Model {
  /**
   * @remarks
   * Filters clusters by cluster ID.
   * 
   * > This cluster ID is not the ACK cluster ID, but the id field in the data returned by this operation.
   * 
   * @example
   * cb7d4cc26c8f845fb8a8255ffd394820e
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster status. Valid values:
   * - `Running`: The cluster is managed normally.
   * - `Installing`: An installation task is in progress for the cluster.
   * - `Uninstalling`: An uninstallation task is in progress for the cluster.
   * - `Upgrading`: An update task is in progress for the cluster.
   * - `Offline`: The cluster is offline and management is abnormal.
   * 
   * @example
   * Running
   */
  clusterStatus?: string;
  /**
   * @remarks
   * The cluster type. Valid values:
   * - `ACK`: ACK cluster.
   * - `CUSTOM`: Custom cluster. Default clusters are custom clusters.
   * 
   * @example
   * ACK
   */
  clusterType?: string;
  /**
   * @remarks
   * The current page number, starting from 1.
   * 
   * @example
   * 1
   */
  current?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated. Use the cluster_id parameter to filter data.
   * 
   * @example
   * cb7d4cc26c8f845fb8a8255ffd394820e
   */
  id?: string;
  /**
   * @remarks
   * Filters clusters by name.
   * 
   * @example
   * proxy-next-upstream
   */
  name?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'cluster_id',
      clusterStatus: 'cluster_status',
      clusterType: 'cluster_type',
      current: 'current',
      id: 'id',
      name: 'name',
      pageSize: 'pageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterStatus: 'string',
      clusterType: 'string',
      current: 'number',
      id: 'string',
      name: 'string',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

