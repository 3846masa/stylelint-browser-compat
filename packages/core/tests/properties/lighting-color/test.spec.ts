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
        features: ['properties'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { lighting-color: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 21,
      message: messages.rejected(
        'properties.lighting-color',
        '"lighting-color" property',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/lighting-color',
        '',
      ),
    },
  ],
});
