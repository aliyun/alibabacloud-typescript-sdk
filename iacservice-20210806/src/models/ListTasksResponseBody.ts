// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksResponseBodyTasksGroupInfo extends $dara.Model {
  /**
   * @remarks
   * The group ID.
   * 
   * @example
   * g-4267dcfbf1b6d1e0652bfbbe995
   */
  groupId?: string;
  /**
   * @remarks
   * The group name.
   * 
   * @example
   * abc
   */
  groupName?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * p-433aead7560571cf1b2bfbbe92b
   */
  projectId?: string;
  /**
   * @remarks
   * The project name.
   * 
   * @example
   * abc
   */
  projectName?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'groupId',
      groupName: 'groupName',
      projectId: 'projectId',
      projectName: 'projectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      groupName: 'string',
      projectId: 'string',
      projectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTasksResponseBodyTasksTags extends $dara.Model {
  /**
   * @remarks
   * The tag key of the task.
   * 
   * @example
   * name
   */
  key?: string;
  /**
   * @remarks
   * The tag key of the module.
   * 
   * @example
   * name
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value of the task.
   * 
   * @example
   * iac-demo
   */
  tagValue?: string;
  /**
   * @remarks
   * The tag value of the task.
   * 
   * @example
   * iac-demo
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      tagKey: 'tagKey',
      tagValue: 'tagValue',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      tagKey: 'string',
      tagValue: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTasksResponseBodyTasks extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically execute the task.
   * 
   * @example
   * false
   */
  autoApply?: boolean;
  /**
   * @remarks
   * The time when the task was created. The time is displayed in UTC and follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2022-07-11T15:09:53Z
   */
  createTime?: string;
  /**
   * @remarks
   * The job ID of the current task.
   * 
   * @example
   * job-123asd
   */
  currentJobId?: string;
  /**
   * @remarks
   * The current job status.
   * 
   * @example
   * Pending
   */
  currentJobStatus?: string;
  /**
   * @remarks
   * Specifies whether deletion protection is enabled. Deletion protection is automatically enabled when managed resources are involved.
   * 
   * @example
   * false
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The execution engine used by the task. Valid values: Terraform and OpenTofu.
   * 
   * @example
   * Terraform
   */
  engineType?: string;
  /**
   * @remarks
   * The group information of the task.
   */
  groupInfo?: ListTasksResponseBodyTasksGroupInfo;
  /**
   * @remarks
   * The latest version number of the module.
   * 
   * @example
   * v3
   */
  latestModuleVersion?: string;
  /**
   * @remarks
   * The module ID.
   * 
   * @example
   * mod-518855d9a058c331e9c60bc0ce
   */
  moduleId?: string;
  /**
   * @remarks
   * The module name.
   * 
   * @example
   * mod-name
   */
  moduleName?: string;
  /**
   * @remarks
   * The module version.
   * 
   * @example
   * v1
   */
  moduleVersion?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * TaskName
   */
  name?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * - Available: The task is available and no jobs are running.
   * - Running: The task is running and a job is currently running.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The list of task tags.
   */
  tags?: ListTasksResponseBodyTasksTags[];
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * task-1525e992f1b621b0ca51647876e
   */
  taskId?: string;
  /**
   * @remarks
   * The execution engine version used by the task. You can use this parameter in combination with engineType to determine whether the version belongs to Terraform or OpenTofu.
   * 
   * @example
   * 1.5.7
   */
  terraformVersion?: string;
  static names(): { [key: string]: string } {
    return {
      autoApply: 'autoApply',
      createTime: 'createTime',
      currentJobId: 'currentJobId',
      currentJobStatus: 'currentJobStatus',
      deletionProtection: 'deletionProtection',
      engineType: 'engineType',
      groupInfo: 'groupInfo',
      latestModuleVersion: 'latestModuleVersion',
      moduleId: 'moduleId',
      moduleName: 'moduleName',
      moduleVersion: 'moduleVersion',
      name: 'name',
      status: 'status',
      tags: 'tags',
      taskId: 'taskId',
      terraformVersion: 'terraformVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoApply: 'boolean',
      createTime: 'string',
      currentJobId: 'string',
      currentJobStatus: 'string',
      deletionProtection: 'boolean',
      engineType: 'string',
      groupInfo: ListTasksResponseBodyTasksGroupInfo,
      latestModuleVersion: 'string',
      moduleId: 'string',
      moduleName: 'string',
      moduleVersion: 'string',
      name: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': ListTasksResponseBodyTasksTags },
      taskId: 'string',
      terraformVersion: 'string',
    };
  }

  validate() {
    if(this.groupInfo && typeof (this.groupInfo as any).validate === 'function') {
      (this.groupInfo as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of results to return per page. Default value: 20. Minimum value: 1. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 98610149-488B-5E48-B981-8D4CE1AF77CD
   */
  requestId?: string;
  /**
   * @remarks
   * The list of tasks.
   */
  tasks?: ListTasksResponseBodyTasks[];
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 55
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      tasks: 'tasks',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      tasks: { 'type': 'array', 'itemType': ListTasksResponseBodyTasks },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tasks)) {
      $dara.Model.validateArray(this.tasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

