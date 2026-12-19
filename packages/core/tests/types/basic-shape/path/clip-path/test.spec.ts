/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types', 'types.basic-shape', 'types.basic-shape.path'],
      },
      browserslist: 'chrome 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clip-path: path("M0 0"); }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'properties.clip-path.path',
        '"path()" function specified as clip-path',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { clip-path: path("M0 0"); }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.basic-shape.path.clip-path',
        'path() function in clip-path',
        'Chrome 30. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
        '',
      ),
    },
  ],
});
