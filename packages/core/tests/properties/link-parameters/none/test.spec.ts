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
        features: ['properties.link-parameters'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          link-parameters: none;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.link-parameters.none',
        '"none" value specified as link-parameters',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/link-parameters',
      ),
    },
  ],
});
