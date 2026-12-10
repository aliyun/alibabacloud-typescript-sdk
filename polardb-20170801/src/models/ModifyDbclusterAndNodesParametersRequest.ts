// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterAndNodesParametersRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to clear binlogs. This parameter takes effect only when binlogs are disabled.
   * 
   * @example
   * false
   */
  clearBinlog?: boolean;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The cluster ID. The DBClusterStatus of the target cluster must be Running. You can call the DescribeDBClusters operation to check the current status. Prerequisite: The DBClusterStatus of the cluster must be Running. You can call the DescribeDBClusters operation to verify the status.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-**********
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The node IDs. You can set this parameter to modify the cluster parameters and the parameters of specified nodes. Separate multiple node IDs with commas (,).
   * 
   * > If this parameter is left empty, only the cluster parameters are modified.
   * 
   * @example
   * pi-**********,pi-**********
   */
  DBNodeIds?: string;
  /**
   * @remarks
   * Specifies whether to perform only a dry run. Valid values: true and false (default). If you set this parameter to true, a dry run is performed to check your permissions and whether the request parameters, target cluster, and specified nodes belong to the cluster. If the dry run succeeds, the DryRunOperation error code is returned, and no actual resource changes or tasks are performed. If the dry run fails, a corresponding error code such as InvalidParameters.Format is returned. For example, if DryRun is set to true and the checks succeed, Code=DryRunOperation is returned. If the checks fail, Code=InvalidParameters.Format is returned. A dry run does not cover all quota, dependency, or conflict checks in the actual execution phase. Passing the dry run does not guarantee the success of the subsequent actual execution. If you set this parameter to false, the request is executed normally.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to execute the parameter modification and cluster restart immediately or on a schedule. Valid values:
   * 
   * - **false** (default): Executes the task on a schedule.
   * 
   * - **true**: Executes the task immediately.
   * 
   * @example
   * false
   */
  fromTimeService?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The parameter template ID.
   * 
   * @example
   * pcpg-**********
   */
  parameterGroupId?: string;
  /**
   * @remarks
   * The JSON string of parameters and their values.
   * 
   * @example
   * {"wait_timeout":"86","innodb_old_blocks_time":"10"}
   */
  parameters?: string;
  /**
   * @remarks
   * The latest time to start executing the target scheduled task. The format is `YYYY-MM-DDThh:mm:ssZ` (UTC).
   * > * The latest time must be at least 30 minutes later than the start time.
   * > * If `PlannedStartTime` is set but this parameter is not specified, the latest execution time defaults to 30 minutes after the start time. For example, if `PlannedStartTime` is set to `2021-01-14T09:00:00Z` and this parameter is left empty, the task will start no later than `2021-01-14T09:30:00Z`.
   * 
   * @example
   * 2021-01-14T09:30:00Z
   */
  plannedEndTime?: string;
  /**
   * @remarks
   * The earliest time to start executing the scheduled task within the target time period. The format is `YYYY-MM-DDThh:mm:ssZ` (UTC).
   * > * The start time must be within the next 24 hours. For example, if the current time is `2021-01-14T09:00:00Z`, the allowed start time ranges from `2021-01-14T09:00:00Z` to `2021-01-15T09:00:00Z`.
   * > * If this parameter is left empty, the task is executed immediately by default.
   * 
   * @example
   * 2021-01-14T09:00:00Z
   */
  plannedStartTime?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of secondary clusters in the Global Database Network (GDN) that require parameter settings synchronization.
   * 
   * @example
   * gdn-**********,gdn-**********
   */
  standbyClusterIdListNeedToSync?: string;
  static names(): { [key: string]: string } {
    return {
      clearBinlog: 'ClearBinlog',
      clientToken: 'ClientToken',
      DBClusterId: 'DBClusterId',
      DBNodeIds: 'DBNodeIds',
      dryRun: 'DryRun',
      fromTimeService: 'FromTimeService',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      parameterGroupId: 'ParameterGroupId',
      parameters: 'Parameters',
      plannedEndTime: 'PlannedEndTime',
      plannedStartTime: 'PlannedStartTime',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      standbyClusterIdListNeedToSync: 'StandbyClusterIdListNeedToSync',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clearBinlog: 'boolean',
      clientToken: 'string',
      DBClusterId: 'string',
      DBNodeIds: 'string',
      dryRun: 'boolean',
      fromTimeService: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      parameterGroupId: 'string',
      parameters: 'string',
      plannedEndTime: 'string',
      plannedStartTime: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      standbyClusterIdListNeedToSync: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

