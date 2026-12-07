// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInvocationsRequest extends $dara.Model {
  /**
   * @remarks
   * The command type of the O&M script.
   * 
   * @example
   * RunPowerShellScript
   */
  commandType?: string;
  /**
   * @remarks
   * The encoding format of the returned data.
   * 
   * @example
   * PlainText
   */
  contentEncoding?: string;
  /**
   * @remarks
   * The ID of the cloud desktop. If a cloud desktop is specified, all script execution records of the cloud desktop are queried.
   * 
   * @example
   * ecd-7w78ozhjcwa3u****
   */
  desktopId?: string;
  /**
   * @remarks
   * The list of cloud desktop IDs.
   * 
   * > The `DesktopId` parameter will be deprecated. Use this parameter to pass the list of cloud desktop IDs.
   */
  desktopIds?: string[];
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * alice
   */
  endUserId?: string;
  /**
   * @remarks
   * Specifies whether to return the execution results of all cloud desktops when a remote command is executed on multiple cloud desktops.
   */
  includeInvokeDesktops?: boolean;
  /**
   * @remarks
   * Specifies whether to return the output information of the script execution in the result.
   * 
   * @example
   * false
   */
  includeOutput?: boolean;
  /**
   * @remarks
   * The execution ID of the script process. This value is obtained from the response parameter of the [RunCommand](~~RunCommand~~) operation.
   * 
   * @example
   * t-hz0jdfwd9f****
   */
  invokeId?: string;
  /**
   * @remarks
   * The overall execution status of the script. The overall execution status depends on the combined execution status of one or more cloud desktops in the execution task.
   * 
   * @example
   * Finished
   */
  invokeStatus?: string;
  /**
   * @remarks
   * The ID of the command task, which starts with ct-.
   * 
   * @example
   * ct-0bf5d87fmqqmgxxxx
   */
  jobId?: string;
  /**
   * @remarks
   * The number of entries per page for a paging query.    
   * 
   * - Maximum value: 50.
   * - Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. The value is the NextToken parameter value returned by the previous API call.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6nmB7qrRFJ8vmttjxPL****
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](~~DescribeRegions~~) operation to query the list of regions supported by cloud desktops.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      commandType: 'CommandType',
      contentEncoding: 'ContentEncoding',
      desktopId: 'DesktopId',
      desktopIds: 'DesktopIds',
      endUserId: 'EndUserId',
      includeInvokeDesktops: 'IncludeInvokeDesktops',
      includeOutput: 'IncludeOutput',
      invokeId: 'InvokeId',
      invokeStatus: 'InvokeStatus',
      jobId: 'JobId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commandType: 'string',
      contentEncoding: 'string',
      desktopId: 'string',
      desktopIds: { 'type': 'array', 'itemType': 'string' },
      endUserId: 'string',
      includeInvokeDesktops: 'boolean',
      includeOutput: 'boolean',
      invokeId: 'string',
      invokeStatus: 'string',
      jobId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.desktopIds)) {
      $dara.Model.validateArray(this.desktopIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

