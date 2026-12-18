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
        features: ['properties.flood-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          flood-color: transparent;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.flood-color.transparent',
        '"transparent" value specified as flood-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flood-color',
      ),
    },
  ],
});
