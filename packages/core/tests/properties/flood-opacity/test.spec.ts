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
        #id { flood-opacity: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 20,
      message: messages.rejected(
        'properties.flood-opacity',
        '"flood-opacity" property',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-opacity',
        '',
      ),
    },
  ],
});
