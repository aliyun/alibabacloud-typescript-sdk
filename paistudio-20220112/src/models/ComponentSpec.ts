// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Location } from "./Location";
import { HyperParameterDefinition } from "./HyperParameterDefinition";
import { Channel } from "./Channel";
import { MetricDefinition } from "./MetricDefinition";
import { ConditionExpression } from "./ConditionExpression";


export class ComponentSpec extends $dara.Model {
  /**
   * @remarks
   * The code directory configuration.
   */
  codeDir?: Location;
  /**
   * @remarks
   * The command used to submit the job.
   * 
   * This parameter is required.
   * 
   * @example
   * python -m training_utils.launch
   */
  command?: string;
  /**
   * @remarks
   * The list of hyperparameter settings.
   */
  hyperParameters?: HyperParameterDefinition[];
  /**
   * @remarks
   * The Docker image used to run the algorithm job.
   * 
   * This parameter is required.
   * 
   * @example
   * registry.cn-shanghai.aliyuncs.com/pai-training/kmeans:v1.0.0
   */
  image?: string;
  /**
   * @remarks
   * The list of input data channel configurations.
   */
  inputChannels?: Channel[];
  /**
   * @remarks
   * The type of training job used when running the algorithm.
   * 
   * This parameter is required.
   * 
   * @example
   * TFJob
   */
  jobType?: string;
  /**
   * @remarks
   * The list of metric definitions.
   */
  metricDefinitions?: MetricDefinition[];
  /**
   * @remarks
   * The list of output data channel configurations.
   */
  outputChannels?: Channel[];
  /**
   * @remarks
   * The list of resource requirement configurations.
   */
  resourceRequirements?: ConditionExpression[];
  static names(): { [key: string]: string } {
    return {
      codeDir: 'CodeDir',
      command: 'Command',
      hyperParameters: 'HyperParameters',
      image: 'Image',
      inputChannels: 'InputChannels',
      jobType: 'JobType',
      metricDefinitions: 'MetricDefinitions',
      outputChannels: 'OutputChannels',
      resourceRequirements: 'ResourceRequirements',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeDir: Location,
      command: 'string',
      hyperParameters: { 'type': 'array', 'itemType': HyperParameterDefinition },
      image: 'string',
      inputChannels: { 'type': 'array', 'itemType': Channel },
      jobType: 'string',
      metricDefinitions: { 'type': 'array', 'itemType': MetricDefinition },
      outputChannels: { 'type': 'array', 'itemType': Channel },
      resourceRequirements: { 'type': 'array', 'itemType': ConditionExpression },
    };
  }

  validate() {
    if(this.codeDir && typeof (this.codeDir as any).validate === 'function') {
      (this.codeDir as any).validate();
    }
    if(Array.isArray(this.hyperParameters)) {
      $dara.Model.validateArray(this.hyperParameters);
    }
    if(Array.isArray(this.inputChannels)) {
      $dara.Model.validateArray(this.inputChannels);
    }
    if(Array.isArray(this.metricDefinitions)) {
      $dara.Model.validateArray(this.metricDefinitions);
    }
    if(Array.isArray(this.outputChannels)) {
      $dara.Model.validateArray(this.outputChannels);
    }
    if(Array.isArray(this.resourceRequirements)) {
      $dara.Model.validateArray(this.resourceRequirements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

