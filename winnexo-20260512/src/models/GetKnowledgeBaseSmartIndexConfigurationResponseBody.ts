// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsKnowledgeInsights extends $dara.Model {
  /**
   * @remarks
   * The business ID of the knowledge insights resource.
   * 
   * @example
   * 2001187
   */
  sourceId?: string;
  static names(): { [key: string]: string } {
    return {
      sourceId: 'sourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicCards extends $dara.Model {
  /**
   * @remarks
   * The business ID of the topic cards artifact directory.
   * 
   * @example
   * kb-topic-cards-example
   */
  directoryId?: string;
  static names(): { [key: string]: string } {
    return {
      directoryId: 'directoryId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directoryId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicGraph extends $dara.Model {
  /**
   * @remarks
   * The business ID of the topic graph resource.
   * 
   * @example
   * 2001085
   */
  sourceId?: string;
  static names(): { [key: string]: string } {
    return {
      sourceId: 'sourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicOverview extends $dara.Model {
  /**
   * @remarks
   * The business ID of the topic overview resource.
   * 
   * @example
   * 2001186
   */
  sourceId?: string;
  static names(): { [key: string]: string } {
    return {
      sourceId: 'sourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The resource reference for knowledge insights. This value is empty if the artifact is not yet available.
   */
  knowledgeInsights?: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsKnowledgeInsights;
  /**
   * @remarks
   * The reference to the directory where topic cards are located. This value is empty if the artifact is not yet available.
   */
  topicCards?: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicCards;
  /**
   * @remarks
   * The resource reference for the topic graph. This value is empty if the artifact is not yet available.
   */
  topicGraph?: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicGraph;
  /**
   * @remarks
   * The resource reference for the topic overview. This value is empty if the artifact is not yet available.
   */
  topicOverview?: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicOverview;
  static names(): { [key: string]: string } {
    return {
      knowledgeInsights: 'knowledgeInsights',
      topicCards: 'topicCards',
      topicGraph: 'topicGraph',
      topicOverview: 'topicOverview',
    };
  }

  static types(): { [key: string]: any } {
    return {
      knowledgeInsights: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsKnowledgeInsights,
      topicCards: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicCards,
      topicGraph: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicGraph,
      topicOverview: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifactsTopicOverview,
    };
  }

  validate() {
    if(this.knowledgeInsights && typeof (this.knowledgeInsights as any).validate === 'function') {
      (this.knowledgeInsights as any).validate();
    }
    if(this.topicCards && typeof (this.topicCards as any).validate === 'function') {
      (this.topicCards as any).validate();
    }
    if(this.topicGraph && typeof (this.topicGraph as any).validate === 'function') {
      (this.topicGraph as any).validate();
    }
    if(this.topicOverview && typeof (this.topicOverview as any).validate === 'function') {
      (this.topicOverview as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBodySchedule extends $dara.Model {
  /**
   * @remarks
   * The current five-part cron expression for the automatic execution plan. An empty value indicates manual execution.
   * 
   * @example
   * 0 2 * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The next scheduled execution time in ISO 8601 format. This value is empty if no automatic plan is configured.
   * 
   * @example
   * 2026-11-19T02:00:00+08:00
   */
  nextRunAt?: string;
  /**
   * @remarks
   * The IANA time zone name for the execution plan. The default value is Asia/Shanghai if not configured.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  static names(): { [key: string]: string } {
    return {
      cronExpression: 'cronExpression',
      nextRunAt: 'nextRunAt',
      timezone: 'timezone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronExpression: 'string',
      nextRunAt: 'string',
      timezone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBodyTask extends $dara.Model {
  /**
   * @remarks
   * The bill ID corresponding to the task. The presence of a bill ID does not indicate that the deduction is complete.
   * 
   * @example
   * billing-example
   */
  billingId?: string;
  /**
   * @remarks
   * The billing status of the task, such as PENDING (settlement is not complete) and ENDED (the billing process has ended). This status is returned separately from the task execution status.
   * 
   * @example
   * PENDING
   */
  billingStatus?: string;
  /**
   * @remarks
   * The execution status of the task, such as QUEUED (queued), RUNNING (running), SUCCEEDED (succeeded), and FAILED (failed). Evaluate the build result based on the task status. A successful configuration save does not indicate a successful task.
   * 
   * @example
   * QUEUED
   */
  executionStatus?: string;
  /**
   * @remarks
   * The creation time of the task in ISO 8601 format.
   * 
   * @example
   * 2026-11-18T09:00:00+00:00
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The update time of the task in ISO 8601 format.
   * 
   * @example
   * 2026-11-18T09:01:00+00:00
   */
  gmtModified?: string;
  /**
   * @remarks
   * The description of the most recent task error. This value is empty if no errors occurred.
   * 
   * @example
   * Task execution failed
   */
  lastError?: string;
  /**
   * @remarks
   * The operation type of the smart index task. Valid values: full (full build) and incremental (incremental update).
   * 
   * @example
   * full
   */
  operation?: string;
  /**
   * @remarks
   * The execution progress reported by the task. This value is empty if the task has not yet provided progress.
   * 
   * @example
   * 0
   */
  progress?: number;
  /**
   * @remarks
   * The reporting status of the task result, such as pending (waiting to be reported) and not_required (no reporting required).
   * 
   * @example
   * pending
   */
  reportStatus?: string;
  /**
   * @remarks
   * Specifies whether an existing task is reused. The value is false if no task is reused.
   */
  reused?: boolean;
  /**
   * @remarks
   * The business ID of the smart index task.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  taskKey?: string;
  /**
   * @remarks
   * The trigger type of the task. Valid values: manual (manually triggered) and scheduled (triggered by an automatic plan). The build task generated upon initial enabling uses manual.
   * 
   * @example
   * manual
   */
  triggerType?: string;
  /**
   * @remarks
   * Specifies whether the task usage statistics are complete. This is independent of the task execution status and billing status.
   */
  usageComplete?: boolean;
  static names(): { [key: string]: string } {
    return {
      billingId: 'billingId',
      billingStatus: 'billingStatus',
      executionStatus: 'executionStatus',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      lastError: 'lastError',
      operation: 'operation',
      progress: 'progress',
      reportStatus: 'reportStatus',
      reused: 'reused',
      taskKey: 'taskKey',
      triggerType: 'triggerType',
      usageComplete: 'usageComplete',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingId: 'string',
      billingStatus: 'string',
      executionStatus: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      lastError: 'string',
      operation: 'string',
      progress: 'number',
      reportStatus: 'string',
      reused: 'boolean',
      taskKey: 'string',
      triggerType: 'string',
      usageComplete: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseSmartIndexConfigurationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The references to published smart index artifacts. This value is empty if no artifacts are available or if the configuration is disabled. Internal storage credentials are not included.
   */
  artifacts?: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifacts;
  /**
   * @remarks
   * The bill ID of the current or most recent task. This value is empty if no corresponding task exists. The presence of a bill ID does not indicate that the deduction is complete.
   * 
   * @example
   * billing-example
   */
  billingId?: string;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. If the request fails, a specific business error code is returned.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The business ID of the root directory of the enterprise knowledge base. Subsequent configuration operations use this ID.
   * 
   * @example
   * kb-example
   */
  directoryId?: string;
  /**
   * @remarks
   * Specifies whether the LLM Wiki smart index is enabled. This parameter indicates the configuration toggle and does not indicate that the build task is complete.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The description of the most recent configuration or scan error. This value is empty if no errors occurred.
   * 
   * @example
   * Automatic scan failed
   */
  lastError?: string;
  /**
   * @remarks
   * The business ID of the most recent successful build task. This value is empty if no successful task exists.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  lastSuccessTaskId?: string;
  /**
   * @remarks
   * The configuration lifecycle. Valid values:
   * - DISABLED: The configuration is disabled.
   * - ENABLED: The configuration is enabled.
   * - DISABLING: Artifacts are being cleaned up after the configuration is disabled.
   * 
   * @example
   * ENABLED
   */
  lifecycle?: string;
  /**
   * @remarks
   * The response message. The value is success if the request is successful. If the request fails, this parameter describes the cause of the error.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request tracking ID. You can use this ID to troubleshoot issues with the current call.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The current configuration version. Submit this value as expectedRevision during the next update. The value is 0 if not configured, and increments by 1 after each successful save.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * The automatic execution plan. If cronExpression is empty, manual execution is used.
   */
  schedule?: GetKnowledgeBaseSmartIndexConfigurationResponseBodySchedule;
  /**
   * @remarks
   * The business ID of the smart index artifact directory. This value is empty if no artifact directory exists or if the configuration is disabled.
   * 
   * @example
   * kb-artifacts-example
   */
  targetDirId?: string;
  /**
   * @remarks
   * The task status generated by the current save operation, or the current or most recent task status returned by the read operation. This value is empty if no corresponding task exists.
   */
  task?: GetKnowledgeBaseSmartIndexConfigurationResponseBodyTask;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'artifacts',
      billingId: 'billingId',
      code: 'code',
      directoryId: 'directoryId',
      enabled: 'enabled',
      lastError: 'lastError',
      lastSuccessTaskId: 'lastSuccessTaskId',
      lifecycle: 'lifecycle',
      message: 'message',
      requestId: 'requestId',
      revision: 'revision',
      schedule: 'schedule',
      targetDirId: 'targetDirId',
      task: 'task',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: GetKnowledgeBaseSmartIndexConfigurationResponseBodyArtifacts,
      billingId: 'string',
      code: 'string',
      directoryId: 'string',
      enabled: 'boolean',
      lastError: 'string',
      lastSuccessTaskId: 'string',
      lifecycle: 'string',
      message: 'string',
      requestId: 'string',
      revision: 'number',
      schedule: GetKnowledgeBaseSmartIndexConfigurationResponseBodySchedule,
      targetDirId: 'string',
      task: GetKnowledgeBaseSmartIndexConfigurationResponseBodyTask,
    };
  }

  validate() {
    if(this.artifacts && typeof (this.artifacts as any).validate === 'function') {
      (this.artifacts as any).validate();
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    if(this.task && typeof (this.task as any).validate === 'function') {
      (this.task as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

