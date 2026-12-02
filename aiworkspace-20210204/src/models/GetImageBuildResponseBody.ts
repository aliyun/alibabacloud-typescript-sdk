// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageBuildResponseBodyBuildConfigDataSources extends $dara.Model {
  /**
   * @remarks
   * The ID of the dataset in the workspace.
   * 
   * @example
   * d-************zbs
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The version of the dataset. If you specify this parameter, you must also specify DataSourceId.
   * 
   * @example
   * v1
   */
  dataSourceVersion?: string;
  /**
   * @remarks
   * The read and write permissions for the mounted contextual build content.
   * 
   * @example
   * RO
   */
  mountAccess?: string;
  /**
   * @remarks
   * The mount path.
   * 
   * @example
   * /mnt/data/
   */
  mountPath?: string;
  /**
   * @remarks
   * The custom dataset mount property. Currently, only OSS is supported.
   * 
   * @example
   * {"fs.oss.download.thread.concurrency":"10"}
   */
  options?: string;
  /**
   * @remarks
   * The storage path, including the endpoint. This parameter is mutually exclusive with DataSourceId.
   * 
   * @example
   * oss://{bucket-name}.oss-{region}-internal.aliyuncs.com/{subPath}/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      dataSourceVersion: 'DataSourceVersion',
      mountAccess: 'MountAccess',
      mountPath: 'MountPath',
      options: 'Options',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceVersion: 'string',
      mountAccess: 'string',
      mountPath: 'string',
      options: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBodyBuildConfig extends $dara.Model {
  /**
   * @remarks
   * The image build method. A value of PackageInstallation indicates that software packages are installed on a specified base image. A value of CustomDockerfile indicates that an image is built by using a custom Dockerfile.
   * 
   * @example
   * PackageInstallation
   */
  buildType?: string;
  /**
   * @remarks
   * The list of data sources.
   */
  dataSources?: GetImageBuildResponseBodyBuildConfigDataSources[];
  /**
   * @remarks
   * The content of the Dockerfile.
   * 
   * @example
   * FROM ubuntu:18:04
   * RUN pip3 install numpy==1.19.5
   */
  dockerfile?: string;
  /**
   * @remarks
   * The path of the Dockerfile, which is a relative path to the mounted context path.
   * 
   * @example
   * docker/Dockerfile
   */
  dockerfilePath?: string;
  static names(): { [key: string]: string } {
    return {
      buildType: 'BuildType',
      dataSources: 'DataSources',
      dockerfile: 'Dockerfile',
      dockerfilePath: 'DockerfilePath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buildType: 'string',
      dataSources: { 'type': 'array', 'itemType': GetImageBuildResponseBodyBuildConfigDataSources },
      dockerfile: 'string',
      dockerfilePath: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataSources)) {
      $dara.Model.validateArray(this.dataSources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBodyImageLabels extends $dara.Model {
  /**
   * @remarks
   * The key of the image label, which identifies the name of the label.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The value of the image label, which corresponds to the key in the same label.
   * 
   * @example
   * value1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class GetImageBuildResponseBodyImage extends $dara.Model {
  /**
   * @remarks
   * The description of the generated image in the workspace.
   * 
   * @example
   * Build test image
   */
  description?: string;
  /**
   * @remarks
   * The list of labels used to tag the image in the workspace. Each label consists of a key and a value.
   */
  labels?: GetImageBuildResponseBodyImageLabels[];
  /**
   * @remarks
   * The display name of the generated image in the workspace.
   * 
   * @example
   * test-v1
   */
  name?: string;
  /**
   * @remarks
   * The full URI of the generated image in the target repository, including the repository domain name, namespace, repository name, and image version label (tag).
   * 
   * @example
   * user-test-registry-vpc.cn-wulanchabu.cr.aliyuncs.com/pai-test/pai-test:test-v1
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      labels: 'Labels',
      name: 'Name',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      labels: { 'type': 'array', 'itemType': GetImageBuildResponseBodyImageLabels },
      name: 'string',
      uri: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBodyResourceResourceConfig extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores used by the image build task. For example, 4 indicates 4 cores.
   * 
   * @example
   * 4
   */
  CPU?: string;
  /**
   * @remarks
   * The memory capacity used by the image build task. For example, 8Gi indicates 8 GiB.
   * 
   * @example
   * 8Gi
   */
  memory?: string;
  static names(): { [key: string]: string } {
    return {
      CPU: 'CPU',
      memory: 'Memory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CPU: 'string',
      memory: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBodyResource extends $dara.Model {
  /**
   * @remarks
   * The pay-as-you-go resource specification. You do not need to specify this parameter when you use subscription resources.
   * 
   * @example
   * ecs.c6.large
   */
  ecsSpec?: string;
  /**
   * @remarks
   * The resource configuration. You do not need to specify this parameter when you use pay-as-you-go resources.
   */
  resourceConfig?: GetImageBuildResponseBodyResourceResourceConfig;
  /**
   * @remarks
   * The resource quota ID.
   * 
   * @example
   * quota123434
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type. Example: Lingjun.
   * 
   * @example
   * Lingjun
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      ecsSpec: 'EcsSpec',
      resourceConfig: 'ResourceConfig',
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ecsSpec: 'string',
      resourceConfig: GetImageBuildResponseBodyResourceResourceConfig,
      resourceId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    if(this.resourceConfig && typeof (this.resourceConfig as any).validate === 'function') {
      (this.resourceConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBodyTargetRegistry extends $dara.Model {
  /**
   * @remarks
   * The ID of the Container Registry (ACR) Enterprise instance that stores the build output.
   * 
   * @example
   * cri-**abcd
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of the target image service. A value of AcrEnterprise indicates Container Registry (ACR) Enterprise Edition.
   * 
   * @example
   * AcrEnterprise
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBodyUserVpc extends $dara.Model {
  /**
   * @remarks
   * The default route network interface egress.
   * 
   * @example
   * eth1
   */
  defaultRoute?: string;
  /**
   * @remarks
   * The extended CIDR blocks.
   */
  extendedCidrs?: string[];
  /**
   * @remarks
   * The security group ID.
   * 
   * @example
   * sg-abcdef**
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vs-abcdef**
   */
  switchId?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-abcdef**
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      defaultRoute: 'DefaultRoute',
      extendedCidrs: 'ExtendedCidrs',
      securityGroupId: 'SecurityGroupId',
      switchId: 'SwitchId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultRoute: 'string',
      extendedCidrs: { 'type': 'array', 'itemType': 'string' },
      securityGroupId: 'string',
      switchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.extendedCidrs)) {
      $dara.Model.validateArray(this.extendedCidrs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageBuildResponseBody extends $dara.Model {
  /**
   * @remarks
   * The visibility of the image build.
   * 
   * @example
   * PUBLIC
   */
  accessibility?: string;
  /**
   * @remarks
   * The build configuration, which specifies the content of the Dockerfile to be built.
   * BuildType currently supports the following two types:
   *  PackageInstallation: Installs software packages based on a specified image.
   *  CustomDockerfile: Builds an image based on a custom Dockerfile.
   */
  buildConfig?: GetImageBuildResponseBodyBuildConfig;
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * 12345678********
   */
  creator?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2025-11-04T06:22:02.000Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The time when the image build record was last updated, in ISO 8601 format.
   * 
   * @example
   * 2025-11-04T06:22:02.000Z
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * The information about the custom image generated by the build, including the image name, description, URI, and labels.
   */
  image?: GetImageBuildResponseBodyImage;
  /**
   * @remarks
   * The image build ID.
   * 
   * @example
   * build-****ks92
   */
  imageBuildId?: string;
  /**
   * @remarks
   * The ID of the build task.
   * 
   * @example
   * dlc-****ks92
   */
  imageBuildJobId?: string;
  /**
   * @remarks
   * The name of the image build task.
   * 
   * @example
   * build-my-image
   */
  imageBuildJobName?: string;
  /**
   * @remarks
   * The user-defined tags for the image build job.
   * 
   * @example
   * {"labelKey":"labelValue"}
   */
  imageBuildJobTags?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the custom image generated by the build job in the PAI workspace.
   * 
   * @example
   * image-4c62******53uor
   */
  imageId?: string;
  /**
   * @remarks
   * Specifies whether to overwrite the image tag.
   */
  overwriteImageTag?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 681192FB-****-****-****-*****C9E4
   */
  requestId?: string;
  /**
   * @remarks
   * The runtime resources for the build task.
   */
  resource?: GetImageBuildResponseBodyResource;
  /**
   * @remarks
   * The target image service configuration.
   */
  targetRegistry?: GetImageBuildResponseBodyTargetRegistry;
  /**
   * @remarks
   * The user VPC information.
   */
  userVpc?: GetImageBuildResponseBodyUserVpc;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 12345
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      accessibility: 'Accessibility',
      buildConfig: 'BuildConfig',
      creator: 'Creator',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      image: 'Image',
      imageBuildId: 'ImageBuildId',
      imageBuildJobId: 'ImageBuildJobId',
      imageBuildJobName: 'ImageBuildJobName',
      imageBuildJobTags: 'ImageBuildJobTags',
      imageId: 'ImageId',
      overwriteImageTag: 'OverwriteImageTag',
      requestId: 'RequestId',
      resource: 'Resource',
      targetRegistry: 'TargetRegistry',
      userVpc: 'UserVpc',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessibility: 'string',
      buildConfig: GetImageBuildResponseBodyBuildConfig,
      creator: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      image: GetImageBuildResponseBodyImage,
      imageBuildId: 'string',
      imageBuildJobId: 'string',
      imageBuildJobName: 'string',
      imageBuildJobTags: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      imageId: 'string',
      overwriteImageTag: 'boolean',
      requestId: 'string',
      resource: GetImageBuildResponseBodyResource,
      targetRegistry: GetImageBuildResponseBodyTargetRegistry,
      userVpc: GetImageBuildResponseBodyUserVpc,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.buildConfig && typeof (this.buildConfig as any).validate === 'function') {
      (this.buildConfig as any).validate();
    }
    if(this.image && typeof (this.image as any).validate === 'function') {
      (this.image as any).validate();
    }
    if(this.imageBuildJobTags) {
      $dara.Model.validateMap(this.imageBuildJobTags);
    }
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    if(this.targetRegistry && typeof (this.targetRegistry as any).validate === 'function') {
      (this.targetRegistry as any).validate();
    }
    if(this.userVpc && typeof (this.userVpc as any).validate === 'function') {
      (this.userVpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

