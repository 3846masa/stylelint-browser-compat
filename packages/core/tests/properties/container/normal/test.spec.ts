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
        features: ['properties.container'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          container: normal;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.container.normal',
        '"normal" value specified as container',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container',
      ),
    },
  ],
});
