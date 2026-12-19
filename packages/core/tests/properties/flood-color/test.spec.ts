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
        #id { flood-color: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 18,
      message: messages.rejected(
        'properties.flood-color',
        '"flood-color" property',
        'Opera 12.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-color',
        '',
      ),
    },
  ],
});
